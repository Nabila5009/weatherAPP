

import { useState } from "react";

export default function useWeatherAgent(setMessages) {
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (userMsg) => {
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream",
        {
          method: "POST",
          headers: {
            "x-mastra-dev-playground": "true",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: [userMsg],
            runId: "weatherAgent",
            maxRetries: 2,
            maxSteps: 5,
            temperature: 0.5,
            topP: 1,
            runtimeContext: {},
            threadId: "YOUR_ROLL_NUMBER_HERE", // 👈 apna roll number
            resourceId: "weatherAgent",
          }),
        }
      );

      if (!response.ok || !response.body) {
        throw new Error("API request failed");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      // 👇 agent ka empty message add karo
      setMessages((prev) => [...prev, { role: "agent", content: "" }]);

      let result = "";
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Line by line process
        const lines = buffer.split(/\n/);
        buffer = lines.pop(); // last incomplete line rakho

        for (let line of lines) {
          line = line.trim();
          if (line.startsWith("0:")) {
            // Extract quoted text → 0:"The"
            let text = line.replace(/^0:/, "").trim();
            text = text.replace(/^"|"$/g, ""); // remove quotes
            result += text;

            setMessages((prev) => {
              const updated = [...prev];
              const lastIndex = updated.length - 1;
              updated[lastIndex] = { role: "agent", content: result };
              return updated;
            });
          }
        }
      }
    } catch (err) {
      console.error("API Error:", err);
      setMessages((prev) => [
        ...prev,
        { role: "agent", content: "⚠️ API call failed. Try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return { sendMessage, isLoading };
}
