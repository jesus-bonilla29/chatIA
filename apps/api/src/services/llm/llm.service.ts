import type { ChatRequest, ChatResponse } from "../../types/chat.types.js";

interface LlmProvider {
  completeChat(input: ChatRequest): Promise<ChatResponse>;
}

export class LlmService {
  constructor(private readonly provider: LlmProvider) {}

  async chat(payload: ChatRequest): Promise<ChatResponse> {
    return this.provider.completeChat(payload);
  }
}
