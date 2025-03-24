"use server";

import { db } from "@/db";
import { companyTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import type { CompanyResponses } from "./types";

async function getCompanyResponses(cikStr: number): Promise<CompanyResponses> {
  const responses = await db.query.responseTable.findFirst({
    where: eq(companyTable.cikStr, cikStr),
  });

  if (!responses) return {} as CompanyResponses;

  return responses;
}

export const getCachedCompanyResponses = unstable_cache(getCompanyResponses, [
  "company-responses",
]);
