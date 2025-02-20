import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getCompanyData } from "./getCompanyData";

type Props = {
  symbol: string;
};

export default async function CompanyDetails(props: Props) {
  const { symbol } = props;

  const company = await getCompanyData(symbol);
  if (!company) return;

  const items = [
    { title: "Company Details", content: company.businessImperative },
    { title: "Key Risks & Issues", content: company.keyRisksIssues },
    { title: "Financial Insights", content: company.financialInsights },
    { title: "Key People", content: company.keyPeople },
    { title: "SWOT Analysis", content: company.swotAnalysis },
  ];

  return (
    <div className="flex w-full flex-col gap-8">
      {items.map((item, index) => (
        <div
          key={item.title}
          className={cn("w-3/4", index % 2 === 0 ? "self-start" : "self-end")}
        >
          <Card>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>{item.content}</CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}
