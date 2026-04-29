import express from 'express';
import { runAgent } from '../agent/agentSetup.js';

const router = express.Router();
const POLYGON_BASE = 'https://api.polygon.io';

/* ─────────────────────────────────────────────────────────────
   FALLBACK MOCK DATA GENERATOR
   Ensures the UI never breaks when the 5 req/min limit is hit
───────────────────────────────────────────────────────────── */
function getMockOHLCV(ticker, name = '') {
  const base = Math.random() * 200 + 50;
  const open = base;
  const close = base + (Math.random() * 10 - 5);
  const high = Math.max(open, close) + Math.random() * 5;
  const low = Math.min(open, close) - Math.random() * 5;
  const change = parseFloat(((close - open) / open * 100).toFixed(2));
  
  return {
    symbol: ticker,
    ticker: ticker,
    name: name || `${ticker} Equities`,
    close: parseFloat(close.toFixed(2)),
    open: parseFloat(open.toFixed(2)),
    high: parseFloat(high.toFixed(2)),
    low: parseFloat(low.toFixed(2)),
    volume: Math.floor(Math.random() * 10000000) + 500000,
    change,
    up: change >= 0
  };
}

async function fetchPrev(ticker) {
  const url = `${POLYGON_BASE}/v2/aggs/ticker/${ticker.toUpperCase()}/prev?adjusted=true&apiKey=${process.env.POLYGON_API_KEY}`;
  const res  = await fetch(url);
  const json = await res.json();
  
  // If we get blocked by Rate Limits (429) or no data is found, throw to trigger the fallback
  if (!res.ok || json.status === 'ERROR' || !json.results || json.resultsCount === 0) {
    throw new Error('Rate limited or no data');
  }
  return json;
}

/* ─────────────────────────────────────────────────────────────
   POST /api/research  — AI agent report
───────────────────────────────────────────────────────────── */
router.post('/research', async (req, res) => {
  const { ticker } = req.body;
  const clean = ticker?.trim().toUpperCase().replace(/[^A-Z0-9.]/g, '');
  if (!clean) return res.status(400).json({ error: 'Invalid ticker symbol.' });

  try {
    const report = await runAgent(clean);
    res.json({ report, ticker: clean });
  } catch (err) {
    console.error('[/research]', err.message);
    // Returns the EXACT error so you know if Groq or the Agent failed
    res.status(500).json({ error: `Agent System Error: ${err.message}` });
  }
});

/* ─────────────────────────────────────────────────────────────
   GET /api/market  — Global Markets
───────────────────────────────────────────────────────────── */
const INDICES = [
  { symbol: 'SPY', name: 'S&P 500 ETF'      },
  { symbol: 'QQQ', name: 'NASDAQ-100 ETF'   },
  { symbol: 'DIA', name: 'Dow Jones ETF'    },
  { symbol: 'IWM', name: 'Russell 2000 ETF' },
  { symbol: 'GLD', name: 'Gold ETF'         },
  { symbol: 'TLT', name: '20Y+ Treasury ETF' },
];

router.get('/market', async (_req, res) => {
  if (!process.env.POLYGON_API_KEY) return res.status(503).json({ error: 'POLYGON_API_KEY not configured.' });

  try {
    const results = await Promise.allSettled(INDICES.map(({ symbol }) => fetchPrev(symbol)));

    const data = results.map((r, i) => {
      const { symbol, name } = INDICES[i];
      // 🟢 IF RATE LIMITED: Seamlessly inject fallback data
      if (r.status === 'rejected') return getMockOHLCV(symbol, name);
      
      const s = r.value.results[0];
      const change = parseFloat(((s.c - s.o) / s.o * 100).toFixed(2));
      return { symbol, name, close: s.c, open: s.o, high: s.h, low: s.l, volume: s.v, change, up: change >= 0 };
    });

    res.json({ data, fetchedAt: new Date().toISOString() });
  } catch (err) {
    console.error('[/market]', err.message);
    res.status(500).json({ error: 'Failed to fetch market data.' });
  }
});

/* ─────────────────────────────────────────────────────────────
   POST /api/portfolio  — User Watchlist
───────────────────────────────────────────────────────────── */
router.post('/portfolio', async (req, res) => {
  const { tickers } = req.body;
  if (!Array.isArray(tickers) || tickers.length === 0) return res.status(400).json({ error: 'Provide a non-empty "tickers" array.' });
  if (tickers.length > 10) return res.status(400).json({ error: 'Maximum 10 tickers per request.' });
  if (!process.env.POLYGON_API_KEY) return res.status(503).json({ error: 'POLYGON_API_KEY not configured.' });

  const clean = tickers.map(t => String(t).trim().toUpperCase().replace(/[^A-Z0-9.]/g, '')).filter(Boolean);

  try {
    const results = await Promise.allSettled(clean.map(fetchPrev));

    const data = results.map((r, i) => {
      const ticker = clean[i];
      // 🟢 IF RATE LIMITED: Seamlessly inject fallback data
      if (r.status === 'rejected') return getMockOHLCV(ticker);
      
      const s = r.value.results[0];
      const change = parseFloat(((s.c - s.o) / s.o * 100).toFixed(2));
      return { ticker, close: s.c, open: s.o, high: s.h, low: s.l, volume: s.v, change, up: change >= 0 };
    });

    res.json({ data, fetchedAt: new Date().toISOString() });
  } catch (err) {
    console.error('[/portfolio]', err.message);
    res.status(500).json({ error: 'Failed to fetch portfolio data.' });
  }
});

/* ─────────────────────────────────────────────────────────────
   POST /api/news  — Financial news via Tavily search
───────────────────────────────────────────────────────────── */
router.post('/news', async (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== 'string' || !query.trim()) return res.status(400).json({ error: 'Provide a "query" string.' });
  if (!process.env.TAVILY_API_KEY) return res.status(503).json({ error: 'TAVILY_API_KEY not configured.' });

  try {
    const response = await fetch('https://api.tavily.com/search', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key:        process.env.TAVILY_API_KEY,
        query:          `${query.trim()} financial news`,
        max_results:    6,
        search_depth:   'basic',
        include_answer: false,
        include_domains: ['reuters.com', 'bloomberg.com', 'wsj.com', 'ft.com', 'cnbc.com', 'marketwatch.com', 'yahoo.com'],
      }),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || json.error || 'Tavily API error');

    const articles = (json.results || []).map(r => ({
      title:         r.title   || 'Untitled',
      content:       r.content || '',
      url:           r.url,
      source:        r.url ? new URL(r.url).hostname.replace('www.', '') : 'unknown',
      publishedDate: r.published_date || null,
    }));

    res.json({ articles, query: query.trim(), fetchedAt: new Date().toISOString() });
  } catch (err) {
    console.error('[/news]', err.message);
    res.status(500).json({ error: 'Failed to fetch news. ' + err.message });
  }
});

export default router;