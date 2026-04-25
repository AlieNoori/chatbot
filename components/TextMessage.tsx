import { type Message } from "../types/Message";

interface Props {
  message: Message;
}

export function TextMessage({ message: { text, from } }: Props) {
  const isBot = from === "bot";
  return (
    <div className={`flex ${isBot ? "justify-end" : "justify-start"}`}>
      <div
        className={`w-fit max-w-[60%] rounded-2xl ${isBot ? "bg-neutral-800" : "bg-neutral-500"} px-4 py-3`}
      >
        {text}
      </div>
    </div>
  );
}
