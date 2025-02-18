import { industryData } from "@/app/(authed)/industry/data";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { ChatInterface } from "../chat/chat-interface";

type Props = {
  industry: string;
};

export function IndustryInterface(props: Props) {
  const { industry } = props;

  const data = industryData.find((d) => d.industry === industry);

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <Tabs defaultValue="key-players" className="w-full">
        <div className="mx-auto flex w-full flex-col items-center justify-center gap-6 py-6">
          <TabsList>
            <TabsTrigger value="key-players">Key Players</TabsTrigger>
            <TabsTrigger value="trends">Industry Trends</TabsTrigger>
            <TabsTrigger value="investing">
              Investment Opportunities
            </TabsTrigger>
            <TabsTrigger value="swot">SWOT Analysis</TabsTrigger>
            <TabsTrigger value="risks">Industry Risks</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="key-players">
          <Card className="mx-auto max-h-[50svh] w-3/4 overflow-y-scroll">
            <div className=" m-6 flex flex-col gap-6 ">
              {data?.key_players.map((player) => (
                <div key={player.name}>
                  <Link href={{ pathname: "/chat", query: { q: player.name } }}>
                    <h1 className="font-bold">{player.name}</h1>
                  </Link>
                  <p>
                    <em>Market Cap</em>: {player.market_cap}
                  </p>
                  <p>
                    <em>Role</em>: {player.role}
                  </p>
                  <p>
                    <em>Recent News</em>: {player.recent_news}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="trends">
          <Card className="mx-auto max-h-[50svh] w-3/4 overflow-scroll">
            <div className=" m-6 flex flex-col gap-6 ">
              {data?.industry_trends.map((trend) => (
                <div key={trend.trend}>
                  <h1 className="font-bold">{trend.trend}</h1>
                  <p>{trend.description}</p>
                  <br />
                  <p>
                    <em>Impact</em>: {trend.impact}
                  </p>

                  <p>
                    <em>Timeframe</em>: {trend.timeframe}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="investing">
          <Card className="mx-auto max-h-[50svh] w-3/4 overflow-scroll">
            <div className=" m-6 flex flex-col gap-6 ">
              {data?.investment_opportunities.map((opp) => (
                <div key={opp.opportunity}>
                  <h1 className="font-bold">{opp.opportunity}</h1>
                  <p>{opp.description}</p>
                  <br />
                  <p>
                    <em>Potential Return</em>: {opp.potential_return}
                  </p>
                  <p>
                    <em>Risk Level</em>: {opp.risk_level}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="swot">
          <Card className="mx-auto max-h-[50svh] w-3/4 overflow-scroll">
            <div className=" m-6 flex flex-col gap-6 ">
              <div>
                <h1 className="font-bold">Strengths</h1>
                <ul>
                  {data?.swot_analysis.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h1 className="font-bold">Weaknesses</h1>
                <ul>
                  {data?.swot_analysis.weaknesses.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h1 className="font-bold">Opportunities</h1>
                <ul>
                  {data?.swot_analysis.opportunities.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h1 className="font-bold">Threats</h1>
                <ul>
                  {data?.swot_analysis.threats.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="risks">
          <Card className="mx-auto max-h-[50svh] w-3/4 overflow-scroll">
            <div className=" m-6 flex flex-col gap-6 ">
              {data?.industry_risks.map((risk) => (
                <div key={risk.risk}>
                  <h1 className="font-bold">{risk.risk}</h1>

                  <p>{risk.description}</p>
                  <br />
                  <p>
                    <em>Impact</em>: {risk.impact}
                  </p>
                  <p>
                    <em>Likelihood</em>: {risk.likelihood}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
      <div className="mx-auto flex w-full flex-col items-center justify-center gap-6 py-6">
        <div className="flex w-full items-center justify-center">
          <ChatInterface company={industry} />
        </div>
      </div>
    </div>
  );
}
