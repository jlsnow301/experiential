import { ContextSelect } from "@/components/context-select";
import { Page } from "@/components/page-container";
import type { RouteParams } from "@/lib/params";
import type { Metadata } from "next";
import { IndustryDashboard } from "@/features/industry/industry-dashboard";
import { DropDownItem } from "@/components/context-select/types";

export const metadata: Metadata = {
  title: "EXP Ai Industry Page",
  description: "EXP Ai Industry page",
};

type SearchParams = {
  /** industry name **/
  q: string;
};

const industries: DropDownItem[] = [
  { name: "Technology", symbol: "tech" },
  { name: "Healthcare", symbol: "health" },
  { name: "Financial", symbol: "finance" },
  { name: "Energy", symbol: "energy" },
];

export default async function IndustryPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;

  const selected = (await searchParams)?.q?.toString() ?? "";
  const industry = industries.find((i) => i.symbol === selected);

  return (
    <Page>
      <Page.Header>
        <Page.Title>Industry</Page.Title>
        <ContextSelect
          currentKey={selected}
          items={industries}
          redirectPath="/industry"
          title="industry"
        />
      </Page.Header>
      <Page.Content>
        <IndustryDashboard />
        // Selected industry name here //
      </Page.Content>
    </Page>
  );
}
