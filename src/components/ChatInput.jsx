import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex mt-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message..."
        className="flex-1 rounded-l-2xl px-3 py-2 outline-none 
                   bg-white/70"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded-r-2xl hover:bg-blue-700"
      >
        Send
      </button>
    </form>
  );
}
