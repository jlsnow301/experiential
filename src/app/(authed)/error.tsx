"use client";

import { Button } from "@/components/ui/button";
import type { ErrorProps } from "@/lib/params";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Error Page",
  description: "Error page",
};

export default function ErrorPage(props: ErrorProps) {
  const { reset } = props;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <h2 className="font-bold text-2xl text-primary">Something went wrong!</h2>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
