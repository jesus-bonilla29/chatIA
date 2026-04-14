import cors from "cors";
import express from "express";
import pinoHttp from "pino-http";
import pino from "pino";
import { createChatRouter } from "./routes/chat.routes.js";
import { ChatController } from "./controllers/chat.controller.js";
import { LlmService } from "./services/llm/llm.service.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

export const createApp = (llmService: LlmService) => {
  const app = express();
  const logger = pino();
  const chatController = new ChatController(llmService);

  app.use(cors());
  app.use(express.json({ limit: "1mb" }));
  app.use((pinoHttp as unknown as (opts: { logger: pino.Logger }) => express.RequestHandler)({ logger }));

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/chat", createChatRouter(chatController));
  app.use(errorMiddleware);

  return app;
};
