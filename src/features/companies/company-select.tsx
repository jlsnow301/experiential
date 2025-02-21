import { ContextSelect } from "@/components/context-select";
import { getCompanies } from "./getCompanies";

type Props = {
  symbol: string;
};

export async function CompanySelect(props: Props) {
  const { symbol } = props;

  const companies = await getCompanies();

  return (
    <ContextSelect
      currentKey={symbol}
      displayKey
      items={companies}
      redirectPath="/chat"
      title="company"
    />
  );
}
