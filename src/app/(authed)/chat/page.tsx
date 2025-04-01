import { SelectorSkeleton } from "@/components/context-select/skeleton";
import { Page } from "@/components/page-container";
import { ChatInterface } from "@/features/chat/chat-interface";
import { CompanySelect } from "@/features/companies/company-select";
import { getCachedCompanies } from "@/features/companies/getCompanies";
import type { RouteParams } from "@/lib/params";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "EXP Ai Chat Page",
  description: "EXP Ai Chat page",
};

type SearchParams = {
  /** company stock symbol */
  q: string;
};

export default async function ChatPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;
  const companies = await getCachedCompanies();
  const symbol = (await searchParams)?.q?.toString() ?? "";

  return (
    <Page>
      <Page.Header>
        <Page.Title>Chat</Page.Title>
        <Suspense fallback={<SelectorSkeleton title="company" />}>
          <CompanySelect 
            companies={companies} 
            redirectPath="/chat" 
            ticker={symbol} 
          />
        </Suspense>
      </Page.Header>
      <Page.Content>
        <ChatInterface company={symbol} />
      </Page.Content>
    </Page>
  );
}
