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
import { type Section, sections } from "./sections";
import { SwotAnalysis } from "./swot-analysis";
import type { Company } from "./types";

type Props = {
  symbol: string;
};

export async function CompanyDetails(props: Props) {
  const { symbol } = props;

  const company = await getCompanyData(symbol);
  if (!company) return;

  if (!company.businessImperative) {
    return <NoDataAvailable symbol={symbol} />;
  }

  // We only want to show sections that have content
  const items: Section[] = [];

  for (const section of sections) {
    const content = company[section.key as keyof Company];
    if (content && typeof content === "string") {
      items.push({ ...section, content });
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
          {sections.map((section) => (
            <TabsTrigger key={section.key} value={section.key}>
              {section.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {items.map((item) => {
          const isSwot = item.title === "SWOT Analysis";

          const content = isSwot
            ? SwotAnalysis(item.content ?? "")
            : item.content;

          return (
            <TabsContent
              key={item.key}
              value={item.key}
              className="flex flex-1 overflow-hidden"
            >
              <Card className="flex flex-1 flex-col">
                <CardHeader className="border-b">
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="overflow-y-auto whitespace-pre-wrap p-4">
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
