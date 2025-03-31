import { ContextSelect } from "@/components/context-select";
import type { Company } from "./types";

type Props = {
  companies: Company[];
  redirectPath: string;
  ticker: string;
};

export async function CompanySelect(props: Props) {
  const { companies = [], ticker, redirectPath } = props;

  const remapped = companies.map((co) => ({
    name: co.title,
    symbol: co.ticker,
  }));

  return (
    <ContextSelect
      currentKey={ticker}
      displayKey
      items={remapped}
      redirectPath={redirectPath}
      title="company"
    />
  );
}
