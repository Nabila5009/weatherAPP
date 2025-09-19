

// import { useState } from "react";
// import MessageList from "./MessageList";
// import ChatInput from "./ChatInput";
// import useWeatherAgent from "../hooks/useWeatherAgent";

// export default function ChatWindow() {
//   const [messages, setMessages] = useState([]);
//   const { sendMessage, isLoading } = useWeatherAgent(setMessages);

//   const handleSend = (text) => {
//     if (!text.trim()) return;
//     const userMsg = { role: "user", content: text };
//     setMessages((prev) => [...prev, userMsg]);
//     sendMessage(userMsg);
//   };

//   return (
//     <div className="w-full max-w-lg h-[80vh] flex flex-col 
//                     rounded-2xl shadow-xl backdrop-blur-md bg-white/20 p-4">
//       <MessageList messages={messages} />
//       <ChatInput onSend={handleSend} disabled={isLoading} />
//     </div>
//   );
// }


import { useState } from "react";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import useWeatherAgent from "../hooks/useWeatherAgent";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const { sendMessage, isLoading } = useWeatherAgent(setMessages);

  const handleSend = (text) => {
    if (!text.trim()) return;
    const userMsg = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    sendMessage(userMsg);
  };

  const handleClear = () => {
    setMessages([]);
  };

  return (
    <div className="w-full max-w-5xl h-[700px] flex flex-col bg-white rounded-lg shadow-md border border-gray-200">
      {/* Header with Clear Chat button */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <h2 className="font-semibold text-gray-700">Weather Assistant</h2>
        <button
          onClick={handleClear}
          className="text-sm px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
        >
          Clear Chat
        </button>
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-6">
        <MessageList messages={messages} isLoading={isLoading} />
      </div>

      {/* Input box */}
      <div className="border-t border-gray-200 p-4">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}
