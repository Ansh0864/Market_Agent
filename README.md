# 📈 Market Agent: Real-Time Financial RAG System

Market Agent is an autonomous, full-stack financial intelligence platform built on an **Agentic Retrieval-Augmented Generation (RAG)** architecture. It leverages LangChain, real-time market APIs, and Llama 3.3-70B to synthesize institutional-grade stock research reports in under 30 seconds.

Unlike traditional RAG systems that query static vector databases, Market Agent utilizes **Dynamic API Retrieval** to fetch live price action and breaking news, augmenting the LLM's prompt with up-to-the-second financial context to prevent hallucinations and ensure data-driven analysis.

---

## 🧠 The RAG Architecture

Market Agent implements a "Tool-Calling Agent" approach to RAG, executing a three-step pipeline for every research query:

1. **Retrieval (Data & Sentiment Gathering):** When a ticker (e.g., `NVDA`) is requested, the LangChain agent orchestrates parallel tool calls. It retrieves structured OHLCV (Open, High, Low, Close, Volume) data via the **Polygon.io API** and performs a targeted, domain-specific semantic search for breaking news via the **Tavily AI API** (scanning sources like Bloomberg, Reuters, and WSJ).
2. **Augmentation (Context Construction):** The retrieved JSON data and raw article snippets are injected into a highly structured `System Prompt`. This augments the baseline knowledge of the LLM, forcing it to ground its analysis exclusively in the newly retrieved facts.
3. **Generation (Synthesis & Formatting):** The augmented payload is processed by **Llama 3.3-70B (via Groq's ultra-fast inference)**. The model generates a comprehensive Markdown report detailing Price Performance, Market Sentiment, Recent News Catalysts, Analyst Outlook, and Key Risks.

---

## ✨ Core Features

* **🤖 AI Research Agent:** The flagship RAG module. Enter a US stock ticker to generate a comprehensive markdown report. Features an animated terminal UI detailing the agent's parallel tool-calling steps.
* **🌍 Global Markets Overview:** A real-time dashboard displaying OHLCV data for major indices (SPY, QQQ, DIA, IWM, GLD, TLT), categorized by sector.
* **💼 Portfolio Watchlist:** A persistent, localized stock tracker allowing users to monitor up to 10 positions. Calculates daily dollar/percentage changes and aggregate portfolio performance.
* **📰 Financial News Feed:** An AI-curated news search engine powered by Tavily. Filters for premium financial publications and includes quick-filters for trending macroeconomic topics.
* **🛡️ Fallback Resilience:** Includes built-in mock data generators to ensure the UI never breaks when API rate limits (like Polygon's 5 req/min free tier) are hit.

---

## 🛠️ Technology Stack

**Frontend (Client)**
* **Framework:** React 18 + Vite
* **Routing:** React Router DOM
* **Styling:** Custom CSS with dark/light mode context (featuring a custom cyberpunk/neon UI aesthetic)
* **Rendering:** `react-markdown` for parsing LLM-generated reports

**Backend (Server)**
* **Runtime:** Node.js + Express
* **Agent Framework:** LangChain.js (`@langchain/core`, `@langchain/groq`, `langchain/agents`)
* **LLM Engine:** ChatGroq (`llama-3.3-70b-versatile` running on Groq LPUs for <30s inference)
* **Retrieval APIs:** Polygon.io (Market Data), Tavily AI (News Search)

---

## ⚙️ Agent Decision Workflow

To ensure high-quality, hallucination-free outputs, the LangChain Agent Executor is bound by a strict System Prompt and fallback rules:

1. **Input Sanitization:** The user's requested ticker is scrubbed of special characters and validated before any API calls are made.
2. **Tool Execution Strategy:** The agent utilizes `get_stock_performance` to pull exact numerical data and `tavily_search_results_json` to pull narrative data. 
3. **Strict Formatting Mandates:** The LLM is instructed to generate exactly five sections (`PRICE PERFORMANCE`, `MARKET SENTIMENT`, `RECENT NEWS & CATALYSTS`, `ANALYST OUTLOOK`, `KEY RISKS`). It is explicitly barred from adding conversational filler.
4. **Graceful Degradation:** If the Polygon API hits a rate limit, the tool is programmed to intercept the `429` error and supply the Agent with mathematical approximations so the LLM generation process does not crash, noting the estimation in the final report.

---

## 🗺️ Future Roadmap

While the core RAG architecture is highly capable, the following features are planned for future iterations:

* **[ ] User Authentication:** Integration of JWT or OAuth (e.g., Google/GitHub) to allow cross-device syncing of the Portfolio Watchlist.
* **[ ] Additional Retrieval Tools:** Adding an SEC Filings tool to allow the LLM to read recent 10-K and 10-Q documents for deeper fundamental analysis.
* **[ ] PDF Export:** Expanding the current `.md` download feature to generate styled PDF reports using a library like `react-pdf`.
* **[ ] Intraday Charting:** Upgrading from purely previous-close data to intraday candlestick charts utilizing a charting library like Lightweight Charts or Recharts.

---

## 🚀 Installation & Setup

### 1. Prerequisites
* Node.js (v18+ recommended)
* API Keys for Groq, Polygon.io, and Tavily.

### 2. Clone the Repository
```bash
git clone [https://github.com/Ansh0864/Market_Agent.git](https://github.com/Ansh0864/Market_Agent.git)
cd Market_Agent
