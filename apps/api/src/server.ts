import { createApp } from "./app.js";
import { env } from "./config/env.js";
import OpenAI from "openai";
import { LlmService } from "./services/llm/llm.service.js";
import { OpenAIProvider } from "./services/llm/providers/openai.provider.js";

const openai = new OpenAI({
  apiKey: env.OPENROUTER_API_KEY,
  baseURL: env.OPENROUTER_BASE_URL
});
const llmService = new LlmService(
  new OpenAIProvider(openai, env.OPENROUTER_MODEL)
);
const app = createApp(llmService);

app.listen(env.PORT, () => {
  console.log(`API running on http://localhost:${env.PORT}`);
});
