import { ContextSelect } from "@/components/context-select";
import { Page } from "@/components/page-container";
import {} from "@/components/ui/card";
import { getDummyCompanies } from "@/features/companies/getCompanies";
import type { RouteParams } from "@/lib/params";

type SearchParams = {
  // q is used for company stock symbol
  q: string;
};

export default async function CompanyPage(props: RouteParams<SearchParams>) {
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
      <Page.Content>Test</Page.Content>
    </Page>
  );
}
