import { z } from "zod";

export const chatRoleSchema = z.enum(["system", "user", "assistant"]);

export const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: chatRoleSchema,
        content: z.string().min(1).max(4000)
      })
    )
    .min(1),
  model: z.string().min(1).optional(),
  temperature: z.number().min(0).max(2).optional()
});
