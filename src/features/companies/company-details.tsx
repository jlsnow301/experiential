import { LoadingSpinner } from "@/components/loading-spinner";
import { AnimatedCards } from "./animated-cards";
import { getCompanyData } from "./getCompanyData";
import { NoDataAvailable } from "./no-data";
import type { Company, DataItem } from "./types";

type Props = {
  symbol: string;
};

const sections = new Map<string, keyof Company>([
  ["Company Details", "businessImperative"],
  ["Key Risks & Issues", "keyRisks"],
  ["Financial Insights", "financialInsights"],
  ["Key People", "keyPeople"],
  ["SWOT Analysis", "swotAnalysis"],
]);

export async function CompanyDetails(props: Props) {
  const { symbol } = props;

  const company = await getCompanyData(symbol);
  if (!company) return;

  if (!company.businessImperative) {
    return <NoDataAvailable symbol={symbol} />;
  }

  const items: DataItem[] = [];

  for (const [title, key] of sections.entries()) {
    const content = company[key];
    if (content && typeof content === "string") {
      items.push({ title, content });
    }
  }

  return <AnimatedCards items={items} />;
}

export function LoadingDetails() {
  return (
    <div className="flex h-[500px] w-full flex-col items-center justify-center gap-8">
      <LoadingSpinner />
      <p className="text-muted-foreground">Loading company details...</p>
    </div>
  );
}
