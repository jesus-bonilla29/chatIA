import { Router } from "express";
import type { ChatController } from "../controllers/chat.controller.js";

export const createChatRouter = (chatController: ChatController): Router => {
  const router = Router();
  router.post("/", chatController.chat);
  return router;
};
