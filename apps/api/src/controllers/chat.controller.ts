import type { Request, Response, NextFunction } from "express";
import type { LlmService } from "../services/llm/llm.service.js";
import { chatRequestSchema } from "../schemas/chat.schema.js";

export class ChatController {
  constructor(private readonly llmService: LlmService) {}

  chat = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload = chatRequestSchema.parse(req.body);
      const response = await this.llmService.chat(payload);
      res.json(response);
    } catch (error) {
      next(error);
    }
  };
}
