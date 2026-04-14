# Chat IA basico con Node + TypeScript

MVP de chat IA con backend en Express y frontend en React.

## Requisitos

- Node.js 20+
- pnpm 9+
- API key de OpenRouter (plan gratuito disponible)

## Setup

1. Copia variables:
   - `cp .env.example .env` (en Windows PowerShell: `Copy-Item .env.example .env`)
2. Instala dependencias:
   - `pnpm install`
3. Ajusta `OPENROUTER_API_KEY` en `.env`

Modelos gratis recomendados en OpenRouter:
- `mistralai/mistral-7b-instruct:free`
- `google/gemma-2-9b-it:free`
- `meta-llama/llama-3.1-8b-instruct:free`

## Ejecutar en desarrollo

```bash
pnpm dev
```

- API: `http://localhost:4000`
- Web: `http://localhost:5173`

## Endpoint principal

`POST /api/chat`

Ejemplo body:

```json
{
  "messages": [
    { "role": "user", "content": "Hola, quien eres?" }
  ],
  "temperature": 0.7
}
```

Respuesta:

```json
{
  "reply": "Hola, soy un asistente IA...",
  "usage": {
    "promptTokens": 12,
    "completionTokens": 18,
    "totalTokens": 30
  }
}
```

## Tests

```bash
pnpm --filter @chat-ia/api test
```

Incluye pruebas de:
- request valido a `/api/chat`
- request invalido con payload incorrecto
