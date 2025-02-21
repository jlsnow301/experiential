import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCompanyData } from "./getCompanyData";
import { NoDataAvailable } from "./no-data";
import { SwotAnalysis } from "./swot-analysis";
import type { Company } from "./types";

type Props = {
  symbol: string;
};

type Item = {
  value: string;
  title: string;
  content: string;
};

const sections = {
  businessImperative: "Business Imperative",
  keyRisks: "Key Risks",
  financialInsights: "Financial Insights",
  keyPeople: "Key People",
  swotAnalysis: "SWOT Analysis",
} as const;

export async function CompanyDetails(props: Props) {
  const { symbol } = props;

  const company = await getCompanyData(symbol);
  if (!company) return;

  if (!company.businessImperative) {
    return <NoDataAvailable symbol={symbol} />;
  }

  const items: Item[] = [];
  for (const [key, title] of Object.entries(sections)) {
    const content = company[key as keyof Company];
    if (content && typeof content === "string") {
      items.push({ title, content, value: key });
    }
  }

  return (
    <>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{company.name}</CardTitle>
          <CardDescription>{company.symbol}</CardDescription>
        </CardHeader>
      </Card>

      <Tabs
        defaultValue="businessImperative"
        className="flex flex-1 overflow-hidden"
      >
        <TabsList className="grid w-full grid-cols-5">
          {Object.entries(sections).map(([key, title]) => (
            <TabsTrigger key={key} value={key}>
              {title}
            </TabsTrigger>
          ))}
        </TabsList>
        {items.map((item) => {
          const isSwot = item.title === "SWOT Analysis";

          const content = isSwot ? SwotAnalysis(item.content) : item.content;

          return (
            <TabsContent
              key={item.value}
              value={item.value}
              className="flex flex-1 overflow-hidden"
            >
              <Card className="flex flex-1 flex-col">
                <CardHeader className="border-b">
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="overflow-y-auto whitespace-pre-wrap">
                  {content}
                </CardContent>
              </Card>
            </TabsContent>
          );
        })}
      </Tabs>
    </>
  );
}
