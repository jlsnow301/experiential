"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { SwotAnalysis } from "./swot-analysis";
import type { DataItem } from "./types";

type Props = {
  items: DataItem[];
};

export function AnimatedCards(props: Props) {
  const { items } = props;

  return (
    <motion.div
      className="flex flex-col gap-8"
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.5,
          },
        },
        hidden: {},
      }}
    >
      {items.map((item, index) => {
        const isSWOT = item.title.includes("SWOT");
        const content = !isSWOT ? item.content : SwotAnalysis(item.content);

        return (
          <motion.div
            className={cn(index % 2 === 0 ? "self-start" : "self-end", "w-3/4")}
            key={item.title}
            variants={{
              visible: { opacity: 1, y: 0 },
              hidden: { opacity: 0, y: 50 },
            }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="whitespace-pre-line">
                {content}
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
