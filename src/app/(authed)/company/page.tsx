import { SelectorSkeleton } from "@/components/context-select/skeleton";
import { LoadingSpinner } from "@/components/loading-spinner";
import { Page } from "@/components/page-container";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CompanyDetails } from "@/features/companies/company-details";
import { CompanySelect } from "@/features/companies/company-select";
import { getCachedCompanies } from "@/features/companies/getCompanies";
import type { RouteParams } from "@/lib/params";
import { InfoIcon } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "EXP Ai Company Page",
  description: "EXP Ai Company page",
};

type SearchParams = {
  // q is used for company stock symbol
  q: string;
};

export default async function CompanyPage(props: RouteParams<SearchParams>) {
  const { searchParams } = props;

  const ticker = (await searchParams)?.q?.toString() ?? "";
  const companies = await getCachedCompanies();

  const company = companies.find((c) => c.ticker === ticker);

  return (
    <Page>
      <Page.Header>
        <Page.Title>Company</Page.Title>
        <Suspense fallback={<SelectorSkeleton title="company" />}>
          <CompanySelect
            companies={companies}
            redirectPath="/company"
            ticker={ticker}
          />
        </Suspense>
      </Page.Header>
      <Page.Content className="flex-col items-center gap-2 overflow-hidden">
        {!company ? (
          <NoCompanySelected />
        ) : (
          <Suspense fallback={<LoadingDetails />}>
            <CompanyDetails company={company} />
          </Suspense>
        )}
      </Page.Content>
    </Page>
  );
}

function NoCompanySelected() {
  return (
    <div className="flex h-[500px] w-full items-center justify-center">
      <Alert className="w-1/3">
        <AlertTitle className="flex items-center gap-2">
          <InfoIcon className="h-4 w-4 text-muted-foreground" /> No company
          selected
        </AlertTitle>
        <AlertDescription>
          Make a selection from the dropdown above
        </AlertDescription>
      </Alert>
    </div>
  );
}

function LoadingDetails() {
  return (
    <div className="flex h-[500px] w-full flex-col items-center justify-center gap-8">
      <LoadingSpinner />
      <p className="text-muted-foreground">Loading company details...</p>
    </div>
  );
}
