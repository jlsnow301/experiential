"use server";

type Company = {
  name: string;
  symbol: string;
};

const dummyCompanies: Company[] = [
  {
    name: "Tesla",
    symbol: "TSLA",
  },
  {
    name: "Amazon",
    symbol: "AMZN",
  },
  {
    name: "Google",
    symbol: "GOOG",
  },
  {
    name: "Apple",
    symbol: "AAPL",
  },
  {
    name: "Microsoft",
    symbol: "MSFT",
  },
];

/** Dev only */
export async function getDummyCompanies() {
  return dummyCompanies;
}

/** This is the REAL function, it works, but there's no need for all this info in dev */
export async function getSP500Companies() {
  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/datasets/s-and-p-500-companies/refs/heads/main/data/constituents.csv",
      {
        cache: "force-cache",
        next: {
          // Once a week
          revalidate: 60 * 60 * 24 * 7,
        },
      },
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const text = await response.text();
    const rows = text.split("\n");

    const sp500Companies = rows.slice(1).map(parseCSVLine);

    return sp500Companies;
  } catch (error) {
    console.error("Error fetching S&P 500 data:", error);
    throw error;
  }
}

/** Sometimes there are quotes around the name, which confuses comma splitting. */
function parseCSVLine(line: string): Company {
  const firstCommaIndex = line.indexOf(",");
  const symbol = line.slice(0, firstCommaIndex);

  const remainingContent = line.slice(firstCommaIndex + 1).trim();

  let name = "";
  // "BXP, Inc"
  if (remainingContent.startsWith('"')) {
    name = remainingContent.slice(1).split('",')[0];
  } else {
    name = remainingContent.split(",")[0];
  }

  return { symbol, name };
}
