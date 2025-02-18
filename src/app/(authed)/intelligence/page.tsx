import {} from "@/components/ui/card";
import type { RouteParams } from "@/lib/params";

type SearchParams = {
  // q is used for company stock symbol
  q: string;
};

export default async function IntelligencePage(
  props: RouteParams<SearchParams>,
) {
  const { searchParams } = props;
  const currentCompany = (await searchParams)?.q?.toString() ?? "";

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <header className="flex shrink-0 items-center justify-between">
        <h1 className="font-bold text-2xl text-white">Company Intelligence</h1>
      </header>
    </div>
  );
}
