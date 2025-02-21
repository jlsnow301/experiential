import { downloadFiling, getCompanySubmissions } from "./utils.mjs";
/** @import { CompanyTicker, Entry } from "./types.mjs"; */

/**
 * Primary procedural function for getting a company filing
 * @param {CompanyTicker} dbEntry - The database entry to get the filing for
 * @param {string} filingType - The type of filing to get
 * @returns {Promise<Entry>} The filing
 */
export async function getFiling(dbEntry, filingType) {
  const { cik_str, ticker } = dbEntry;
  const paddedCik = String(cik_str).padStart(10, "0");

  try {
    const submissions = await getCompanySubmissions(paddedCik);
    if (!submissions) throw new Error(`Submissions not found for ${ticker}`);

    const recentFilings = submissions.filings.recent;
    const filingIndex = recentFilings.form.findIndex(
      (filing) => filing === filingType,
    );

    if (filingIndex === -1)
      throw new Error(`${filingType} not found for ${ticker}`);

    const accessionNumber = recentFilings.accessionNumber[filingIndex].replace(
      /-/g,
      "",
    );
    const primaryDocument = recentFilings.primaryDocument[filingIndex];
    const filingDate = recentFilings.filingDate[filingIndex];

    const content = await downloadFiling(
      paddedCik,
      accessionNumber,
      primaryDocument,
    );
    if (!content) throw new Error(`Content not found for ${ticker}`);

    return {
      content,
      filingDate,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    throw new Error(
      `Failed to get ${filingType} filing for ${ticker}: ${message}`,
    );
  }
}
