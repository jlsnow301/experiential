import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tabSectionMetadata } from "./companyData";
import type { Company } from "./companyData";
import { ObjectContent } from "./modular";
import { ListContent } from "./modular";
import { StringContent } from "./modular";

type Props = {
  /** Currently selected company data */
  data: Company;
};

export function CompanyAnalysis(props: Props) {
  const { data } = props;

  return (
    <Tabs
      defaultValue={tabSectionMetadata[0].tabKey}
      className="flex flex-1 flex-col"
    >
      <TabsList className="grid w-full grid-cols-5">
        {tabSectionMetadata.map((tab) => (
          <TabsTrigger
            className="font-bold"
            key={tab.tabKey}
            value={tab.tabKey}
          >
            {tab.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabSectionMetadata.map(({ tabKey }) => (
        <CompanyAnalysisTabContent
          key={tabKey}
          tabSectionName={tabKey}
          data={data}
        />
      ))}
    </Tabs>
  );
}

type CompanyAnalysisTabContentProps = {
  tabSectionName: string;
  data: Company;
};

/** This is unsafe but fine for now */
function contentIsObject(
  content: Record<string, unknown>,
): content is Record<string, string | string[]> {
  return typeof content === "object" && !Array.isArray(content);
}

function CompanyAnalysisTabContent(props: CompanyAnalysisTabContentProps) {
  const { data, tabSectionName } = props;

  const tab = tabSectionMetadata.find(
    (tabSection) => tabSection.tabKey === tabSectionName,
  );

  if (!tab) return;
  const { name, description, tabKey } = tab;

  const content = data[tabKey as keyof Company];

  return (
    <TabsContent value={tabSectionName} className="h-full">
      <Card className="flex h-full flex-col">
        <CardHeader>
          <CardTitle className="text-xl">{name}</CardTitle>
          <CardDescription className="text-sm">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <div className="p-6 pt-0 pb-0">
            {typeof content === "string" ? (
              <StringContent content={content} />
            ) : Array.isArray(content) ? (
              <ListContent content={content} />
            ) : contentIsObject(content) ? (
              <ObjectContent content={content} />
            ) : (
              <p>No matching component for displaying this tab content.</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="gap-4">
          <CompanyAnalysisTabChatBox />
        </CardFooter>
      </Card>
    </TabsContent>
  );
}

// component for a tab-specific chat box - just a placeholder for now
function CompanyAnalysisTabChatBox() {
  //TODO: Make text from here query the chat model with the context from the tab
  //   content

  return (
    <>
      <Input className="p-4" />
      <Button className="p-4">Ask</Button>
    </>
  );
}
