import express from 'express';
import cors    from 'cors';
import dotenv  from 'dotenv';
import apiRoutes from './routes/apiRoutes.js';

dotenv.config();

const app = express();

// Allow requests from the Vite dev server and any configured client origin
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    // allow non-browser tools (curl, Postman) and configured origins
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: ${origin} not allowed`));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

// Mount API routes
app.use('/api', apiRoutes);

// 404 handler
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('[SERVER ERROR]', err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 QUANT_ARENA server running on http://localhost:${PORT}`);
  console.log(`   GROQ key    : ${process.env.GROQ_API_KEY    ? '✅ set' : '❌ missing'}`);
  console.log(`   Polygon key : ${process.env.POLYGON_API_KEY ? '✅ set' : '❌ missing'}`);
  console.log(`   Tavily key  : ${process.env.TAVILY_API_KEY  ? '✅ set' : '❌ missing'}\n`);
});