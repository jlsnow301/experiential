import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Company } from "./companyData";

type Props = {
  data: Company;
};

export function CompanyOverview(props: Props) {
  const { data } = props;
  const { name, symbol, summary, industry } = data;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          {name} - ({symbol})
        </CardTitle>
        <CardDescription>{industry}</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">{summary}</CardContent>
    </Card>
  );
}
