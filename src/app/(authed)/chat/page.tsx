import { getSP500Companies } from "@/app/(authed)/chat/getCompanies";
import { ContextSelect } from "@/components/context-select";
import type { RouteParams } from "@/lib/params";
import { ChatInterface } from "./chat-interface";

type SearchParams = {
  /** company name */
  q: string;
};

export default async function ChatPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;
  const company = (await searchParams)?.q?.toString() ?? "";
  const companies = await getSP500Companies();

  return (
    <div className="p-4">
      <header className="flex shrink-0 items-center justify-between">
        <h1 className="font-bold text-2xl text-white">Chat</h1>
        <ContextSelect
          currentKey={company}
          findBy="symbol"
          items={companies}
          label="name"
          redirectPath="/chat"
          title="company"
          displayKey
        />
      </header>

      <div className="flex items-center justify-center overflow-hidden">
        <ChatInterface company={company} />
      </div>
    </div>
  );
}
