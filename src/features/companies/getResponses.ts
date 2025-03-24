"use server";

import { db } from "@/db";
import { companyTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { CompanyResponses } from "./types";

export async function getCompanyResponses(
  cikStr: number,
): Promise<CompanyResponses> {
  const responses = await db.query.responseTable.findFirst({
    where: eq(companyTable.cikStr, cikStr),
  });

  if (!responses) return {} as CompanyResponses;

  return responses;
}
