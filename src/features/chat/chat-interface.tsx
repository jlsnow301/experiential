"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Message } from "@/features/chat/types";
import { useMutation } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import { z } from "zod";
import { ChatMessage } from "./chat-message";
import { postChat } from "./postChat";

type Props = {
  company: string;
};

const fakeMessages: Message[] = [
  { role: "user", content: "Hello", timestamp: new Date(), id: "1" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "2" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "3" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "4" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "5" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "6" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "7" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "8" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "9" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "10" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "11" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "12" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "13" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "14" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "15" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "16" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "17" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "18" },
  { role: "user", content: "Hello", timestamp: new Date(), id: "19" },
  { role: "assistant", content: "Hey there!", timestamp: new Date(), id: "20" },
];

export function ChatInterface(props: Props) {
  const { company } = props;

  const [sessionId, setSessionId] = useState<string | undefined>();
  const [messages, setMessages] = useState<Message[]>([]);

  const { mutate, isPending } = useMutation({
    mutationFn: postChat,
    onMutate: ({ query }) => {
      const id = (messages.length + 1).toString();

      setMessages([
        ...messages,
        {
          role: "user",
          content: query,
          timestamp: new Date(),
          id,
        },
      ]);
    },
    onSuccess: (data) => {
      const id = (messages.length + 1).toString();

      if (sessionId !== data.sessionId) {
        setSessionId(data.sessionId);
      }
      setMessages([
        ...messages,
        {
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
          id,
        },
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
    <div className="flex h-full w-1/2 items-center justify-center">
      <Card className="flex h-[800px] w-full flex-col">
        <CardHeader className="border-b">
          <CardTitle className="flex items-center justify-between">
            <p>{company?.toUpperCase()}</p>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              disabled={!company || messages.length === 0}
            >
              Clear
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 space-y-4 overflow-y-auto p-4">
          {fakeMessages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isPending && (
            <ChatMessage
              message={{
                role: "assistant",
                content: "Thinking...",
                timestamp: new Date(),
                id: "-1",
              }}
            />
          )}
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
