# Web Search Agent

A CLI AI agent that uses **LangChain** and **LangGraph** with **Ollama** to chat and search the web. The agent can use a web search tool when it needs real-time or factual information.

## Features

- **Ollama-powered LLM** — Uses `llama3.1:latest` (configurable) via ChatOllama
- **Web search tool** — Calls Ollama’s web search API when the agent needs up-to-date or verified information
- **Conversation memory** — LangGraph `MemorySaver` keeps context within a session
- **Interactive CLI** — Simple readline chat; type `/exit` to quit

## Prerequisites

- **Node.js** (v18+)
- **Ollama** installed and running ([ollama.ai](https://ollama.ai))
- **Ollama API key** — For web search, use an API key from [ollama.com](https://ollama.com) (or your Ollama provider)

## Setup

1. **Clone and install**

   ```bash
   cd web-search-agent
   npm install
   ```

2. **Environment**

   Create a `.env` file in the project root:

   ```env
   OLLAMA_API_KEY=your_ollama_api_key_here
   ```

   The app is started with `--env-file=./.env`, so these variables are loaded automatically.

3. **Ollama**

   - Ensure Ollama is running locally (or that your client points to the right host).
   - Pull the model: `ollama pull llama3.1:latest`

## Usage

Start the agent:

```bash
npm start
```

Then chat in the terminal. The agent will use web search when it needs current or factual data. Type `/exit` to end the session.

## Project structure

```
web-search-agent/
├── client/
│   └── ollama-client.js   # Ollama client with API key auth
├── src/
│   └── main.js            # Agent definition, tools, and CLI loop
├── .env                   # OLLAMA_API_KEY (create this, not committed)
├── package.json
└── README.md
```

## Tech stack

- **LangChain** — LLM and tool definitions
- **LangGraph** — Agent graph and `MemorySaver` checkpointer
- **@langchain/ollama** — ChatOllama integration
- **ollama** — Official Ollama JS client (web search)
- **zod** — Tool input validation

## License

ISC
