import { DynamicTool } from '@langchain/core/tools';

export const tavilyTool = new DynamicTool({
  name:        'tavily_search_results_json',
  description: 'Searches the web for current financial news and information using the Tavily AI search engine. Optimized for financial sources. Input should be a specific search query such as "[TICKER] stock news earnings" or "company name financial results".',

  func: async (query) => {
    const apiKey = process.env.TAVILY_API_KEY;

    if (!apiKey) {
      return 'ERROR: TAVILY_API_KEY is not configured. Cannot search for news.';
    }

    if (!query?.trim()) {
      return 'ERROR: No search query provided.';
    }

    try {
      const response = await fetch('https://api.tavily.com/search', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        signal:  AbortSignal.timeout(12000),
        body: JSON.stringify({
          api_key:        apiKey,
          query:          query.trim(),
          max_results:    4,
          search_depth:   'basic',
          include_answer: false,
          include_domains: [
            'reuters.com', 'bloomberg.com', 'wsj.com', 'ft.com',
            'cnbc.com', 'marketwatch.com', 'seekingalpha.com',
            'fool.com', 'barrons.com', 'forbes.com',
          ],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return `Tavily API error (${response.status}): ${data?.message || data?.error || 'Unknown error'}`;
      }

      if (!data.results || data.results.length === 0) {
        return `No recent news found for query: "${query}". Try a different search term.`;
      }

      // Format results for the LLM to consume
      const formatted = data.results.map((r, i) =>
        `[Article ${i + 1}]
Title:   ${r.title || 'No title'}
Source:  ${r.url}
Date:    ${r.published_date || 'Unknown'}
Content: ${r.content?.slice(0, 500) || 'No content'}`
      );

      return formatted.join('\n\n---\n\n');
    } catch (err) {
      if (err.name === 'TimeoutError') return 'ERROR: Tavily search timed out.';
      return `ERROR: News search failed — ${err.message}`;
    }
  },
});