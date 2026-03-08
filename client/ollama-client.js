import { Ollama } from 'ollama';

export const ollama = new Ollama({headers: {
    "Authorization": `Bearer ${process.env.OLLAMA_API_KEY}`
}});