"use server";

import { db } from "@/db";
import { companies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import type { Company } from "./types";

export async function getCompanyData(symbol: string): Promise<Company> {
  const company = await db.query.companies.findFirst({
    where: eq(companies.symbol, symbol),
  });

  if (!company) notFound();

  return company;
}
