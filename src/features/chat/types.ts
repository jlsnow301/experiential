export type Message = {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  id: string;
};
