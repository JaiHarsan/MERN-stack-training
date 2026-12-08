import React, { useState } from "react";
import { IconSend, IconSparkles } from "./Icons";

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const askQuestion = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      return;
    }

    const userQuestion = question.trim();

    setMessages((prev) => [...prev, { type: "user", text: userQuestion }]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/ask/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to get response");
      }

      setMessages((prev) => [...prev, { type: "ai", text: data.answer }]);
    } catch (error) {
      setMessages((prev) => [...prev, { type: "ai", text: error.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <IconSparkles className="w-4 h-4" />
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Gemini AI Assistant
          </h1>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Ask questions and receive AI-powered answers for your academic workflow.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs flex flex-col h-[520px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                <IconSparkles className="w-6 h-6" />
              </div>
              <h2 className="text-base font-semibold text-slate-900">
                Hello! How can I help you?
              </h2>
              <p className="mt-1 text-xs text-slate-500 max-w-sm">
                Type a question below to start a conversation with the Gemini AI
                assistant.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-xl px-4 py-3 text-sm shadow-2xs ${
                  message.type === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-white border border-slate-200 text-slate-800"
                }`}
              >
                <p
                  className={`text-[11px] font-semibold mb-1 ${
                    message.type === "user"
                      ? "text-indigo-100"
                      : "text-slate-400"
                  }`}
                >
                  {message.type === "user" ? "You" : "Gemini"}
                </p>
                <p className="whitespace-pre-wrap break-words leading-relaxed">
                  {message.text}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-xl px-4 py-3 text-sm bg-white border border-slate-200 text-indigo-600 font-medium">
                Gemini is thinking...
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={askQuestion}
          className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2.5"
        >
          <input
            type="text"
            placeholder="Ask anything..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="flex-1 h-10 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />

          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
          >
            <IconSend className="w-4 h-4" />
            <span>{loading ? "Sending..." : "Send"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default AIAssistant;
