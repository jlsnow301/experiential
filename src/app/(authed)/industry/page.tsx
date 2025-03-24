import { ContextSelect } from "@/components/context-select";
import { Page } from "@/components/page-container";
import type { RouteParams } from "@/lib/params";
import type { Metadata } from "next";
import { Suspense } from "react";
import {IndustryDashboard} from "@/features/industry/industry-dashboard";

export const metadata: Metadata = {
  title: "EXP Ai Industry Page",
  description: "EXP Ai Industry page",
};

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

  const selected = (await searchParams)?.q?.toString() ?? "";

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
        Test
        <IndustryDashboard />
      </Page.Content>
    </Page>
  );
}
