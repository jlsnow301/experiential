/** @import { CompanyTicker } from './types.mjs' */

const headers = {
  "User-Agent": "Experiential AI deepak@experiential.ai",
  "Accept-Encoding": "gzip, deflate",
  Host: "www.sec.gov",
};

/**
 * Gets all symbols and their CIKs
 * @returns {Promise<Record<string, CompanyTicker>>}
 */
export async function getTickers() {
  const dataUrl = process.env.DATA_URL;
  if (!dataUrl) {
    throw new Error("Missing environment variable DATA_URL");
  }

  // The sec likes to throw a text file back sometimes, so we retry
  let attempts = 3;
  while (attempts > 0) {
    try {
      const response = await fetch(dataUrl, { headers });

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
 * Sometimes the titles are all caps, so we convert them To Title Case.
 *
 * Spaces between words are preserved.
 *
 * @param {string} str - The sentence to convert.
 * @returns {string} - The title-cased sentence.
 */
export function toTitleCase(str) {
  return str
    .split(" ")
    .map((word) =>
      word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : "",
    )
    .join(" ");
}
