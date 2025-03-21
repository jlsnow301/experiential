import type { PropsWithChildren } from "react";
import { Providers } from "./providers";
import "./globals.css";

export const metadata = {
  title: "Experiential AI",
  description: "RAG (retreival-augmented generation) models for conversational AI",
  keywords: "RAG, conversational AI, AI, machine learning"
};

export default function RootLayout(props: PropsWithChildren) {
  const { children } = props;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex h-dvh">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
