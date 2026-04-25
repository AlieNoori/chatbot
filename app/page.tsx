"use client";

import { Send } from "iconsax-reactjs";
import { useState } from "react";
import { answerQuestion } from "../api/answerQuestion";
import { LoadingAnswerMessage } from "../components/LoadingAnswerMessage";
import { TextMessage } from "../components/TextMessage";
import { type Message } from "../types/Message";

export default function Chat() {
  const [isStarted, setIsStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isAnswering, setIsAnswering] = useState(false);

  const send = async () => {
    if (!input.trim() && isAnswering) return;
    setIsAnswering(true);
    const message: Message = {
      from: "user",
      text: input,
    };

    setMessages((prev) => [...prev, message]);
    setInput("");
    setIsStarted(true);

    const answer = await answerQuestion();
    const answerMessage: Message = {
      from: "bot",
      text: answer,
    };
    setMessages((prev) => [...prev, answerMessage]);
    setIsAnswering(false);
  };

  return (
    <div className="flex h-full flex-col justify-center gap-5">
      {!isStarted ? (
        <h1 className="text-center text-3xl font-semibold text-neutral-400">
          چطور می‌توانم به شما کمک کنم؟
        </h1>
      ) : (
        <div
          className={`scrollbar flex-1 overflow-y-auto duration-500 [&::-webkit-scrollbar]:hidden ${
            isStarted ? "px-4 pt-6 pb-32" : "flex items-center justify-center"
          }`}
        >
          <div className="mx-auto w-full max-w-2xl space-y-4">
            {messages.map((msg, i) => (
              <TextMessage key={i} message={msg} />
            ))}
            {isAnswering ? <LoadingAnswerMessage /> : null}
          </div>
        </div>
      )}

      <div className="w-full px-4">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center rounded-full bg-neutral-800 px-5 py-3 shadow-lg">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="سوال خود را بپرسید..."
              className="flex-1 bg-transparent text-white placeholder-neutral-400 outline-none"
              onKeyDown={(e) => e.key === "Enter" && send()}
            />

            <button
              disabled={isAnswering}
              onClick={send}
              className="mr-2 rounded-full p-2 transition hover:bg-neutral-700"
            >
              <Send className="rotate-180" size="20" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
