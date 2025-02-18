import { tickers } from "./index.mjs";
/** @import { CompanyTicker, SECSubmission } from './types.mjs' */

const headers = {
  "User-Agent": "Experiential AI deepak@experiential.ai",
  "Accept-Encoding": "gzip, deflate",
  Host: "www.sec.gov",
};

/**
 * Delays the execution of the program for a given number of milliseconds
 * @param {number} ms - The number of milliseconds to delay
 * @returns {Promise<void>}
 */
export async function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Gets all symbols and their CIKs
 * @returns {Promise<Record<string, CompanyTicker>>}
 */
export async function getTickers() {
  // The sec likes to throw a text file back sometimes, so we retry
  let attempts = 3;
  while (attempts > 0) {
    try {
      const response = await fetch(
        "https://www.sec.gov/files/company_tickers.json",
        { headers },
      );

      const json = await response.json();

      return json;
    } catch (error) {
      console.error("Error fetching tickers:", error);
      attempts--;
    }
  }

  throw new Error("Failed to fetch tickers");
}

/**
 * Gets the CIK for a given ticker
 * @param {string} ticker - The ticker to get the CIK for
 * @returns {string | undefined} The CIK for the given ticker
 */
export function getCIK(ticker) {
  const found = Object.values(tickers).find((company) => {
    return company.ticker.toLowerCase() === ticker.toLowerCase();
  });

  return found?.cik_str.toString().padStart(10, "0");
}

/**
 * Gets the company submissions for a given CIK
 * @param {string} cik - The CIK to get the submissions for
 * @returns {Promise<SECSubmission>} The submissions for the given CIK
 */
export async function getCompanySubmissions(cik) {
  try {
    const response = await fetch(
      `https://data.sec.gov/submissions/CIK${cik}.json`,
      { headers },
    );
    return response.json();
  } catch (error) {
    console.error("Error fetching company submissions:", error);
    throw error;
  }
}

/**
 * Downloads a filing from the SEC
 * @param {string} cik - The CIK to download the filing for
 * @param {string} accessionNumber - The accession number of the filing
 * @param {string} primaryDocument - The primary document of the filing
 * @returns {Promise<string>} The content of the filing
 */
export async function downloadFiling(cik, accessionNumber, primaryDocument) {
  try {
    const response = await fetch(
      `https://www.sec.gov/Archives/edgar/data/${cik}/${accessionNumber}/${primaryDocument}`,
      { headers },
    );

    return response.text();
  } catch (error) {
    console.error("Error downloading filing:", error);
    throw error;
  }
}

/**
 * Amazon requests a specific metadata format for S3 files
 * @param {Record<string, string>} metadata - The metadata to create
 * @returns {string} The metadata in the required format
 */
export function createMetadata(metadata) {
  return JSON.stringify({
    metadataAttributes: {
      ...metadata,
    },
  });
}
