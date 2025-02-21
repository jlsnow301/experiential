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
