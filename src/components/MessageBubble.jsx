export default function MessageBubble({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-4 py-2 rounded-2xl max-w-[75%] shadow
          ${isUser ? "bg-blue-500 text-white" : "bg-white/70 text-gray-800"}`}
      >
        {content}
      </div>
    </div>
  );
}
