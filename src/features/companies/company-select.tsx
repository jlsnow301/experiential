import { ContextSelect } from "@/components/context-select";
import { getCompanies } from "./getCompanies";

type Props = {
  redirectPath: string;
  symbol: string;
};

export async function CompanySelect(props: Props) {
  const { symbol, redirectPath } = props;

  const companies = await getCompanies();

  return (
    <ContextSelect
      currentKey={symbol}
      displayKey
      items={companies}
      redirectPath={redirectPath}
      title="company"
    />
  );
}
