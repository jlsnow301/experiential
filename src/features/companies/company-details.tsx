import { AnimatedCards } from "./animated-cards";
import { getCompanyData } from "./getCompanyData";
import { NoDataAvailable } from "./no-data";
import type { Company, DataItem } from "./types";

type Props = {
  symbol: string;
};

const sections = {
  businessImperative: "businessImperative",
  keyRisks: "keyRisks",
  financialInsights: "financialInsights",
  keyPeople: "keyPeople",
  swotAnalysis: "swotAnalysis",
} as const;

export async function CompanyDetails(props: Props) {
  const { symbol } = props;

  const company = await getCompanyData(symbol);
  if (!company) return;

  if (!company.businessImperative) {
    return <NoDataAvailable symbol={symbol} />;
  }

  const items: DataItem[] = [];

  for (const [title, key] of Object.entries(sections)) {
    // Object.entries isn't type safe!
    const content = company[key as keyof Company];
    if (content && typeof content === "string") {
      items.push({ title, content });
    }
  }

  return <AnimatedCards items={items} />;
}
