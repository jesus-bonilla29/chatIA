import { useState, type FormEvent } from "react";

interface MessageInputProps {
  loading: boolean;
  onSend: (text: string) => Promise<void>;
}

export const MessageInput = ({ loading, onSend }: MessageInputProps) => {
  const [text, setText] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setText("");
    await onSend(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="message-form">
      <input
        placeholder="Escribe tu mensaje..."
        value={text}
        onChange={(event) => setText(event.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
};
