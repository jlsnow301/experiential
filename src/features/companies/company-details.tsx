import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCachedCompanyResponses } from "./getResponses";
import { NoDataAvailable } from "./no-data";
import { type Section, sections } from "./sections";
import { SwotAnalysis } from "./swot-analysis";
import type { Company, CompanyResponses } from "./types";

type Props = {
  company: Company;
};

export async function CompanyDetails(props: Props) {
  const { company } = props;

  const responses = await getCachedCompanyResponses(company.cikStr);

  if (!responses.businessImperative) {
    return <NoDataAvailable symbol={company.ticker} />;
  }

  // We only want to show sections that have content
  const items: Section[] = [];

  for (const section of sections) {
    const content = responses[section.key as keyof CompanyResponses];
    if (content && typeof content === "string") {
      items.push({ ...section, content });
    }
  }

  return (
    <>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{company.title}</CardTitle>
          <CardDescription>{company.ticker}</CardDescription>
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
