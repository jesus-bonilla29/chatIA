import type { ChatMessage } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export const sendChat = async (messages: ChatMessage[]) => {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ messages })
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { message?: string }
      | null;
    throw new Error(data?.message ?? "Error al enviar mensaje");
  }

  return (await response.json()) as { reply: string };
};
