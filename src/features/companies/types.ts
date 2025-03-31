import type { companyTable, responseTable } from "@/db/schema";

export type Company = typeof companyTable.$inferSelect;
export type CompanyResponses = typeof responseTable.$inferSelect;

export type DataItem = {
  title: string;
  content: string;
};
