import { cn } from "@/lib/utils";
import type { Message } from "./types";

type Props = {
  message: Message;
};

export function ChatMessage(props: Props) {
  const {
    message: { role, content, timestamp },
  } = props;

  const formattedTime = timestamp.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const isAi = role === "assistant";

  return (
    <div
      className={cn(
        "group relative mb-4 flex",
        isAi ? "justify-start" : "justify-end",
      )}
    >
      <div
        className={cn(
          "relative max-w-[80%] rounded-lg px-4 py-2",
          isAi
            ? "bg-secondary text-secondary-foreground"
            : "bg-primary text-primary-foreground",
        )}
      >
        <p className="text-sm">{content}</p>
        <div
          className={cn(
            "absolute top-0 bottom-0 flex items-center whitespace-nowrap text-sm",
            "text-gray-500 opacity-0 transition-opacity group-hover:opacity-70",
            isAi ? "left-full pl-2" : "right-full pr-2",
          )}
        >
          {isAi ? "AI" : "You"}, {formattedTime}
        </div>
      </div>
    </div>
  );
}
