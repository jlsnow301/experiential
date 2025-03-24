import { bigint, pgTable, text } from "drizzle-orm/pg-core";

export const companyTable = pgTable("company_tickers", {
  cikStr: bigint("cik_str", { mode: "number" }).primaryKey(),
  title: text("title").default("").notNull(),
  ticker: text("ticker").default("").notNull(),
  filingDate: text("filing_date"),
});

export const responseTable = pgTable("responses", {
  cikStr: bigint("cik_str", { mode: "number" }).references(
    () => companyTable.cikStr,
  ),
  businessImperative: text("imperative").default(""),
  keyRisks: text("risks").default(""),
  financialInsights: text("financial").default(""),
  keyPeople: text("people").default(""),
  swotAnalysis: text("swot").default(""),
});
