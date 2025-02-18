import { ContextSelect } from "@/components/context-select";
import { Card, CardDescription, CardHeader } from "@/components/ui/card";
import type { RouteParams } from "@/lib/params";
import { CompanyAnalysis } from "./company-analysis";
import { CompanyOverview } from "./company-overview";
import { companyData } from "./companyData";

type SearchParams = {
  // q is used for company stock symbol
  q: string;
};

export default async function IntelligencePage({
  searchParams,
}: RouteParams<SearchParams>) {
  const currentCompany = (await searchParams)?.q?.toString() ?? "";
  const companyInfo = companyData.find(
    (company) => company.symbol === currentCompany,
  );

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <header className="flex shrink-0 items-center justify-between">
        <h1 className="font-bold text-2xl text-white">Company Intelligence</h1>
        <ContextSelect
          currentKey={currentCompany}
          displayKey
          findBy="symbol"
          items={companyData}
          label="name"
          redirectPath="/intelligence"
          title="company"
        />
      </header>
      {!companyInfo ? (
        <Card>
          <CardHeader>
            <CardDescription>
              Please select a company from the dropdown above.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="mx-auto flex h-full max-w-[50%] flex-col gap-2 ">
          <CompanyOverview data={companyInfo} />
          <CompanyAnalysis data={companyInfo} />
        </div>
      )}
    </div>
  );
}
