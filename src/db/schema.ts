import { bigint, pgTable, text } from "drizzle-orm/pg-core";

export const companies = pgTable("companies", {
  id: bigint({ mode: "number" }).primaryKey().generatedByDefaultAsIdentity({
    name: "companies_id_seq",
    increment: 1,
    minValue: 1,
    maxValue: 2147483647,
    cache: 1,
  }),
  cikStr: bigint("cik_str", { mode: "number" }).notNull(),
  symbol: text("ticker").default("").notNull(),
  name: text("title").default("").notNull(),

  businessImperative: text("imperative").default(""),
  keyRisks: text("risks").default(""),
  financialInsights: text("financial").default(""),
  keyPeople: text("people").default(""),
  swotAnalysis: text("swot").default(""),
});
