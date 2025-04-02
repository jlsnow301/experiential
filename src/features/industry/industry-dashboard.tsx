import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const industries = [
  { title: "Technology", symbol: "tech" },
  { title: "Healthcare", symbol: "health" },
  { title: "Financial", symbol: "finance" },
  { title: "Energy", symbol: "energy" },
]

export function IndustryDashboard() {
  return (
    <div>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="grid auto-rows-min gap-4 md:grid-cols-4">
          {industries.map((industry) => (
            <div key={industry.symbol} className="aspect-video rounded-xl bg-muted/50">
              <Card>
                <CardHeader>
                  <CardTitle>{industry.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{industry.symbol}</CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min">
          Graph
          Graph
          Graph
          Graph
        </div>
      </div>
    </div>
  )
}
