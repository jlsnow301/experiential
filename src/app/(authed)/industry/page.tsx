import type { RouteParams } from "@/lib/params";

type SearchParams = {
  /** industry name **/
  q: string;
};

export default async function IndustryPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;
  const currentIndustry = (await searchParams)?.q?.toString() ?? "Technology";

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <header className="flex shrink-0 items-center justify-between">
        <h1 className="font-bold text-2xl text-foreground">
          {currentIndustry}
        </h1>
      </header>
    </div>
  );
}
