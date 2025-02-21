"use server";

import { db } from "@/db";
import type { Company } from "./types";

type CompanyResponse = Pick<Company, "symbol" | "name">;

export async function getCompanies(): Promise<CompanyResponse[]> {
  try {
    const companies = await db.query.companies.findMany({
      columns: {
        symbol: true,
        name: true,
      },
    });

    return companies;
  } catch (error) {
    console.error("Error fetching companies:", error);

    throw error;
  }
}
