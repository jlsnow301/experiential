"use server";

import { db } from "@/db";
import { unstable_cache } from "next/cache";
import type { Company } from "./types";

async function getCompanies(): Promise<Company[]> {
  const companies = await db.query.companyTable.findMany();

  return companies;
}

export const getCachedCompanies = unstable_cache(getCompanies, ["companies"]);
