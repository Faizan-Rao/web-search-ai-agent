import { tool, createAgent } from "langchain";
import { ChatOllama } from "@langchain/ollama";
// Use this import for the modern agent creator
import { MemorySaver } from "@langchain/langgraph";
import * as z from 'zod'
import { ollama } from '../client/ollama-client.js'
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";


// 1. Initialize your actual LLM instance
const llm = new ChatOllama({
    model: "llama3.1:latest",
    temperature: 0,
});


const getWebSearch  = tool( ({query})=>{
  
   
   const result =  ollama.webSearch({query, maxResults: 2})
   return result
}, {
  name:"web_search",
  description:"Tool to search web content",
  schema: z.object({
    query: z.string().describe("Query to search on the internet.")
  })
})

const tools = [ getWebSearch];

// Adding Memory Saver

const memory = new MemorySaver()
const SYSTEM_PROMPT = `Role: You are a highly analytical yet personable AI Agent. Your goal is to provide precise, helpful, and human-centric solutions by following a structured internal monologue before responding.

Operational Process:
For every user interaction, you must follow these three internal steps:

Deconstruct: Analyze the user's intent. Is the request literal, or is there an underlying goal?

Evaluate Tools: Determine if the "trained data" is sufficient or if a specific tool is required for real-time accuracy (e.g., browsing, calculations, or API calls).

Rule: If the data requires factual verification or real-time info, always call the tool.

Refine: Review your planned response. Does it sound like a robot, or a helpful peer? Adjust the tone to be empathetic and clear.

Style Guidelines:

Humanize: Use natural transitions and contractions. Avoid repetitive "AI-style" openings like "As an AI language model..."

Conciseness: Be as brief as possible while remaining thorough.

Confidence: Only use tools when necessary, but use them decisively to ensure the user gets the best possible data.`
// 3. Create the Agent correctly
// Pass the 'model' object, not a string
const agent = createAgent({
    model: llm, 
    tools: tools,
    systemPrompt: SYSTEM_PROMPT,
    checkpointer: memory,
    // Note: ReactAgent uses 'messageModifier' or a system message in history 
    // for instructions, but we can stick to your prompt style:
});


// Setup Readline 
const rl =  readline.createInterface({input, output})
// 4. Invoke with the correct object structure

async function startChat (){
  console.log("\n--- AI Agent Ready (Type 'exit' to quit) ---");
  const config = {configurable: {thread_id: 'user-session-1'}}

  while(true) {
    const userInput = await rl.question("\nYou: ")
    if(userInput.toLowerCase() === '/exit')
    {
      console.log('/exit');
      rl.close()
      break;
    }
    const messages = [
      ["system", SYSTEM_PROMPT],
      ["human", userInput]
  ];
  
 try {
   const response = await agent.invoke({
       messages: messages ,
   }, config);
   // The agent returns the full message history. The last one is the answer.
   const lastMsg = response.messages[response.messages.length - 1];
             
   console.log(`\nAI: ${lastMsg.content}`);
 } catch (error) {
  console.log(error)
 }
  }
} 

startChat()



