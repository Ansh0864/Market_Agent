import { ChatGroq } from '@langchain/groq';
import { AgentExecutor, createToolCallingAgent } from 'langchain/agents';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { polygonTool } from '../tools/polygonTool.js';
import { tavilyTool } from '../tools/tavilyTool.js';

const SYSTEM_PROMPT = `You are an elite quantitative analyst at a hedge fund. Your task is to generate a professional, structured research report for a given stock ticker.

WORKFLOW (follow in order):
1. Call \`get_stock_performance\` to retrieve the previous session's OHLCV data.
2. Call \`tavily_search_results_json\` with a targeted query like "[TICKER] stock news earnings analysis" to get 2-3 recent news articles.
3. Synthesize both into a clean Markdown report using the structure below.

REPORT FORMAT (use exactly these headings):

### TICKER: [SYMBOL]

### PRICE PERFORMANCE
- Include Close, Open, High, Low prices
- Calculate and include the daily price change and percentage change (Close - Open)
- Include trading volume

### MARKET SENTIMENT
- Based on price action, classify as Bullish / Bearish / Neutral with reasoning

### RECENT NEWS & CATALYSTS
- Summarize each relevant news item in 1-2 sentences
- Note how each item might affect the stock

### ANALYST OUTLOOK
- Synthesize a brief outlook based on the data and news

### KEY RISKS
- List 2-3 specific risks for this position

---
RULES:
- Be concise and data-driven. No filler or caveats.
- If a tool returns an error or no data, note it and proceed with available data.
- Never fabricate financial numbers. Only report what the tools return.
- Format numbers properly: prices as $X.XX, percentages as X.XX%.`;

export const runAgent = async (ticker) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not set in environment variables.');
  }

  const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: 'llama-3.3-70b-versatile', 
    temperature: 0,
    maxTokens: 2048,
  });

  const tools = [polygonTool, tavilyTool];

  const prompt = ChatPromptTemplate.fromMessages([
    ["system", SYSTEM_PROMPT],
    ["human", "Generate a complete research report for the stock ticker: {input}"],
    ["placeholder", "{agent_scratchpad}"],
  ]);

  try {
    const agent = await createToolCallingAgent({ llm: model, tools, prompt });
    const executor = new AgentExecutor({
      agent,
      tools,
      maxIterations: 6,
      returnIntermediateSteps: false,
    });

    const result = await executor.invoke({ input: ticker });

    if (!result?.output) throw new Error('Agent returned empty output.');

    return result.output;
  } catch (err) {
    console.error(`[agentSetup] Error for ${ticker}:`, err.message);
    throw err;
  }
};