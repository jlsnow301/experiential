"use server";

import type { Company } from "./types";

const loremIpsum = {
  businessImperative:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  keyRisksIssues:
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
  financialInsights:
    "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto.",
  keyPeople:
    "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate.",
  swotAnalysis:
    "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.",
};

export async function getCompanyData(symbol: string): Promise<Company> {
  return {
    symbol,
    title: "Company",
    businessImperative: loremIpsum.businessImperative,
    keyRisksIssues: loremIpsum.keyRisksIssues,
    financialInsights: loremIpsum.financialInsights,
    keyPeople: loremIpsum.keyPeople,
    swotAnalysis: loremIpsum.swotAnalysis,
  };
}
