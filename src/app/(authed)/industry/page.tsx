import { ContextSelect } from "@/components/context-select";
import { Page } from "@/components/page-container";
import type { RouteParams } from "@/lib/params";

type SearchParams = {
  /** industry name **/
  q: string;
};

const industries = [
  { name: "Technology", symbol: "tech" },
  { name: "Healthcare", symbol: "health" },
  { name: "Financial", symbol: "finance" },
  { name: "Energy", symbol: "energy" },
];

export default async function IndustryPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;

  const currentIndustry = (await searchParams)?.q?.toString() ?? "";

  return (
    <Page>
      <Page.Header>
        <Page.Title>Chat</Page.Title>
        <ContextSelect
          currentKey={currentIndustry}
          displayKey
          items={industries}
          redirectPath="/industry"
          title="industry"
        />
      </Page.Header>
      <Page.Content>Test</Page.Content>
    </Page>
  );
}
