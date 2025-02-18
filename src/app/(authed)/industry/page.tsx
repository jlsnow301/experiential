import { IndustryInterface } from "@/app/(authed)/industry/industry-interface";
import { ContextSelect } from "@/components/context-select";
import type { RouteParams } from "@/lib/params";
import { industryData } from "./data";

type SearchParams = {
  /** industry name **/
  q: string;
};

const industries = industryData.map((i) => {
  return { name: i.industry };
});

export default async function IndustryPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;
  const industry = (await searchParams)?.q?.toString() ?? "Technology";

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <header className="flex shrink-0 items-center justify-between">
        <h1 className="font-bold text-2xl text-foreground">{industry}</h1>
        <ContextSelect
          items={industries}
          findBy="name"
          currentKey={industry}
          label="name"
          redirectPath="/industry"
          title="Industry"
        />
      </header>
      <IndustryInterface industry={industry} />
    </div>
  );
}
