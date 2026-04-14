import OpenAI from "openai";
import type { ChatMessage, ChatResponse } from "../../../types/chat.types.js";

export class OpenAIProvider {
  constructor(
    private readonly client: OpenAI,
    private readonly defaultModel: string
  ) {}

  async completeChat(input: {
    messages: ChatMessage[];
    model?: string;
    temperature?: number;
  }): Promise<ChatResponse> {
    const completion = await this.client.chat.completions.create({
      model: input.model ?? this.defaultModel,
      messages: input.messages,
      temperature: input.temperature ?? 0.7
    });

    const reply = completion.choices[0]?.message?.content ?? "";

    return {
      reply,
      usage: completion.usage
        ? {
            promptTokens: completion.usage.prompt_tokens,
            completionTokens: completion.usage.completion_tokens,
            totalTokens: completion.usage.total_tokens
          }
        : undefined
    };
  }
}
