import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function IndustryDashboard() {
  return (
    <div>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-4">
            <div className="aspect-video rounded-xl bg-muted/50">
              <Card>
                <CardHeader>
                  <CardTitle>Technology</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Technology</CardDescription>
                </CardContent>
              </Card>
            </div>
            <div className="aspect-video rounded-xl bg-muted/50">
              <Card>
                <CardHeader>
                  <CardTitle>Healthcare</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Healthcare</CardDescription>
                </CardContent>
              </Card>
            </div>
            <div className="aspect-video rounded-xl bg-muted/50">
              <Card>
                <CardHeader>
                  <CardTitle>Financial</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Financial</CardDescription>
                </CardContent>
              </Card>
            </div>
            <div className="aspect-video rounded-xl bg-muted/50">
              <Card>
                <CardHeader>
                  <CardTitle>Energy</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Energy</CardDescription>
                </CardContent>
              </Card>
            </div>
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
