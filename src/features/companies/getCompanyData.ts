"use server";

import { db } from "@/db";
import { companies } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { Company } from "./types";

export async function getCompanyData(symbol: string): Promise<Company> {
  try {
    const company = await db.query.companies.findFirst({
      where: eq(companies.symbol, symbol),
    });

    if (!company) {
      throw new Error("Company not found");
    }

    return company;
  } catch (error) {
    console.error("Error fetching company data:", error);

    throw error;
  }
}
