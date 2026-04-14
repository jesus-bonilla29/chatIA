import type { ChatMessage } from "../types";

interface ChatWindowProps {
  messages: ChatMessage[];
}

export const ChatWindow = ({ messages }: ChatWindowProps) => {
  return (
    <section className="chat-window">
      {messages.map((message, idx) => (
        <article key={`${message.role}-${idx}`} className={`msg ${message.role}`}>
          <strong>{message.role}:</strong> {message.content}
        </article>
      ))}
    </section>
  );
};
