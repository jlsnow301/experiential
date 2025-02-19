import { ContextSelect } from "@/components/context-select";
import { Page } from "@/components/page-container";
import { ChatInterface } from "@/features/chat/chat-interface";
import { getDummyCompanies } from "@/features/companies/getCompanies";
import type { RouteParams } from "@/lib/params";

type SearchParams = {
  /** company name */
  q: string;
};

export default async function ChatPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;

  const currentCompany = (await searchParams)?.q?.toString() ?? "";
  const companies = await getDummyCompanies();

  return (
    <Page>
      <Page.Header>
        <Page.Title>Chat</Page.Title>
        <ContextSelect
          currentKey={currentCompany}
          displayKey
          items={companies}
          redirectPath="/chat"
          title="company"
        />
      </Page.Header>
      <Page.Content>
        <ChatInterface
          className="mx-auto h-full w-1/2"
          company={currentCompany}
        />
      </Page.Content>
    </Page>
  );
}
