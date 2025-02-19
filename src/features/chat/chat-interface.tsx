"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message } from "@/features/chat/types";
import { useMutation } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import { z } from "zod";
import { ChatMessage } from "./chat-message";
import { postChat } from "./postChat";

type Props = {
  className?: string;
  company: string;
};

export function ChatInterface(props: Props) {
  const { className, company } = props;

  const [sessionId, setSessionId] = useState<string | undefined>();
  const [messages, setMessages] = useState<Message[]>([]);

  const { mutate, isPending } = useMutation({
    mutationFn: postChat,
    onMutate: ({ query }) => {
      setMessages([
        ...messages,
        { role: "user", content: query, timestamp: new Date() },
      ]);
    },
    onSuccess: (data) => {
      if (sessionId !== data.sessionId) {
        setSessionId(data.sessionId);
      }
      setMessages([
        ...messages,
        { role: "assistant", content: data.message, timestamp: new Date() },
      ]);
    },
    onError: (error) => {
      console.error(error);
      // Kind of clunky, it just deletes the last user message
      setMessages(messages.slice(0, -1));
    },
  });

  async function handleClear() {
    setMessages([]);
    setSessionId(undefined);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const target = event.target as HTMLFormElement;

    const formData = new FormData(target);
    const userInput = formData.get("message");

    // 2048 totally arbitrary: set to whatever you want
    const parsed = z.string().min(1).max(2048).safeParse(userInput);

    if (!parsed.success) return;
    const query = parsed.data;

    if (!query.trim() || isPending) return;

    target.reset();
    mutate({ company, query, sessionId });
  }

  return (
    <div className={className}>
      <Card className="flex h-full w-full flex-col">
        <CardHeader className="flex flex-row items-center justify-between border-b">
          <p className="text-muted-foreground">
            Edgar{company && `: ${company.toUpperCase()}`}
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            disabled={!company || messages.length === 0}
          >
            Clear
          </Button>
        </CardHeader>
        <CardContent className="flex flex-1 p-0">
          <ScrollArea className="flex flex-1 gap-2">
            {messages.map((message, index) => (
              <ChatMessage key={index} message={message} />
            ))}
            {isPending && (
              <ChatMessage
                message={{
                  role: "assistant",
                  content: "Thinking...",
                  timestamp: new Date(),
                }}
              />
            )}
          </ScrollArea>
        </CardContent>
        <CardFooter className="border-t p-4">
          <form onSubmit={handleSubmit} className="flex w-full gap-2">
            <Input
              autoComplete="off"
              className="flex-1"
              disabled={!company}
              name="message"
              placeholder={company ? "Type a message..." : "Select a company"}
              type="text"
            />
            <Button type="submit" disabled={!company}>
              Send
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
