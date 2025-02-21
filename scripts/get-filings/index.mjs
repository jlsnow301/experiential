// @ts-ignore We'll have this in the lambda
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
// @ts-ignore We'll have this in the lambda too
import pkg from "pg";
import { getFiling } from "./get-filing.mjs";
import { createMetadata, delay } from "./utils.mjs";
/** @import { CompanyTicker } from './types.mjs' */

/**
 * Half second delay between each request to avoid rate limiting.
 * @see https://www.sec.gov/developer
 * > Current guidelines limit each user to a total of no more than 10 requests
 * > per second, regardless of the number of machines used to submit requests.
 */
const SEC_REQUIRED_DELAY = 500;

const s3 = new S3Client();

const client = new pkg.Client({
  connectionString: process.env.DATABASE_URL,
});

export async function handler() {
  try {
    console.log("Scheduled execution started");

    const filingType = process.env.FILING_TYPE;
    if (filingType !== "10-K" && filingType !== "10-Q") {
      throw new Error("Invalid filing type");
    }

    const dbUrl = process.env.DATABASE_URL;
    const tableName = process.env.TABLE_NAME;
    if (!dbUrl || !tableName) {
      throw new Error("Missing db environment variables");
    }

    await client.connect();

    // Select just the ticker and cik_str
    const response = await client.query(
      `SELECT ticker, cik_str FROM ${tableName}`,
    );

    /** @type {CompanyTicker[]} */
    const companies = response?.rows ?? [];

    for (const dbEntry of companies) {
      const { ticker } = dbEntry;

      try {
        const filing = await getFiling(dbEntry, filingType);

        const filename = `${ticker}_${filingType}_${filing.filingDate}.htm`;
        const putFile = new PutObjectCommand({
          Bucket: "experiential10kfilings",
          Key: filename,
          Body: filing.content,
        });

        await s3.send(putFile);

        // Makes a metadata file to accompany the upload. This is for filtering,
        // but you can also use it to store other information.
        const putMetadata = new PutObjectCommand({
          Bucket: "experiential10kfilings",
          Key: `${filename}.metadata.json`,
          Body: createMetadata({ company: ticker, filing: filingType }),
        });

        await s3.send(putMetadata);

        console.info(
          `Uploaded ${ticker} ${filingType} filing to S3, awaiting rate limit...`,
        );
        await delay(SEC_REQUIRED_DELAY);
      } catch (error) {
        console.error(`${ticker} failed, skipping. Reason: ${error}`);
      }
    }

    await client.end();
    console.info("Completed all uploads.");

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: `Uploaded ${companies.length} filings`,
        timestamp: new Date().toISOString(),
      }),
    };
  } catch (error) {
    console.error("Error processing filings.");
    console.error(error);

    await client.end();
    process.exit(1);
  }
}
