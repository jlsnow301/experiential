import { tickers } from "./index.mjs";
import { downloadFiling, getCIK, getCompanySubmissions } from "./utils.mjs";
/** @import { Entry } from "./types.mjs"; */

/**
 * Primary procedural function for getting a company filing
 * @param {string} ticker - The ticker to get the filing for
 * @param {string} filingType - The type of filing to get
 * @returns {Promise<Entry>} The filing
 */
export async function getFiling(ticker, filingType) {
  try {
    if (!tickers) throw new Error("No tickers loaded");

    const cik = await getCIK(ticker);
    if (!cik) throw new Error(`CIK not found for ${ticker}`);

    const submissions = await getCompanySubmissions(cik);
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

    const content = await downloadFiling(cik, accessionNumber, primaryDocument);
    if (!content) throw new Error(`Content not found for ${ticker}`);

    return {
      content,
      filingDate,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(
        `Failed to get ${filingType} filing for ${ticker}: ${error.message}`,
      );
    }
    throw new Error(
      `Failed to get ${filingType} filing for ${ticker}: Unknown error`,
    );
  }
}
