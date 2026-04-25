import { Conversatoin } from "@/types/Message";
import { isEnglish } from "@/utils/isEnglish";

type ConversationsProps = {
  label: string;
  conversations: Conversatoin[];
};

export default function Conversations({
  label,
  conversations,
}: ConversationsProps) {
  return (
    <div className="flex flex-col justify-between gap-1.5">
      <h4 className="text-md font-medium text-neutral-400">{label}</h4>
      <ul className="flex w-full flex-col items-center justify-between">
        {conversations.map((con) => (
          <li
            className="flex w-full items-end justify-start gap-2 rounded-lg px-3 py-2 hover:bg-neutral-800"
            key={con.id}
          >
            <span
              dir={isEnglish(con.text) ? "ltr" : "rtl"}
              className="text-center text-sm font-medium"
            >
              {`${con.text.substring(0, 20)}...`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
