/**
 * @typedef {Object} DynamoResponse - Response from a DynamoDB scan
 * @property {Array<CompanyTicker>} Items
 */

/**
 * @typedef {Object} DynamoEntry
 * @property {string} S
 */

/**
 * @typedef {Object} CompanyTicker
 * @property {DynamoEntry} ticker - Their stock symbol
 * @property {DynamoEntry} cik_str - Their ID
 * @property {DynamoEntry} title - Company name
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
