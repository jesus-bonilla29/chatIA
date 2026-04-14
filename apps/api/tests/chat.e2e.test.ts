import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { LlmService } from "../src/services/llm/llm.service.js";

const createMockLlmService = (
  completeChat: () => Promise<{ reply: string }> = async () => ({
    reply: "respuesta mock"
  })
) => new LlmService({ completeChat });

describe("GET /health", () => {
  it("responde con ok=true", async () => {
    const app = createApp(createMockLlmService());
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});

describe("POST /api/chat", () => {
  it("responde con reply en request válido", async () => {
    const app = createApp(createMockLlmService());
    const res = await request(app).post("/api/chat").send({
      messages: [{ role: "user", content: "Hola" }]
    });

    expect(res.status).toBe(200);
    expect(res.body.reply).toBeTypeOf("string");
  });

  it("retorna 400 para payload inválido", async () => {
    const app = createApp(createMockLlmService());
    const res = await request(app).post("/api/chat").send({
      messages: []
    });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Payload inválido");
  });

  it("retorna 400 cuando falta messages", async () => {
    const app = createApp(createMockLlmService());
    const res = await request(app).post("/api/chat").send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Payload inválido");
  });

  it("retorna 500 cuando el proveedor falla", async () => {
    const app = createApp(
      createMockLlmService(async () => {
        throw new Error("fallo proveedor");
      })
    );
    const res = await request(app).post("/api/chat").send({
      messages: [{ role: "user", content: "Hola" }]
    });

    expect(res.status).toBe(500);
    expect(res.body.message).toBe("fallo proveedor");
  });
});
