/**
 * @typedef {Object} CompanyTicker
 * @property {string} ticker - Their stock symbol
 * @property {number} cik_str - Their ID
 */

/**
 * @typedef {Object} Entry
 * @property {string} content - The content of the filing
 * @property {string} filingDate - The date of the filing
 */

/**
 * @typedef {Object} SECSubmission
 * @property {Object} filings
 * @property {Object} filings.recent
 * @property {string[]} filings.recent.form
 * @property {string[]} filings.recent.accessionNumber
 * @property {string[]} filings.recent.primaryDocument
 * @property {string[]} filings.recent.filingDate
 */

// Typescript types
export {};
