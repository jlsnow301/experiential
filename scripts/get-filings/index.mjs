import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getFiling } from "./get-filing.mjs";
import { createMetadata, delay, getTickers } from "./utils.mjs";
/** @import { CompanyTicker, DynamoResponse } from './types.mjs' */

/**  @type {Record<string, CompanyTicker>} */
export let tickers = {};

/**
 * Half second delay between each request to avoid rate limiting.
 * @see https://www.sec.gov/developer
 * > Current guidelines limit each user to a total of no more than 10 requests
 * > per second, regardless of the number of machines used to submit requests.
 */
const SEC_REQUIRED_DELAY = 500;

const s3 = new S3Client();
const dynamodb = new DynamoDBClient();

export async function handler() {
  try {
    const filingType = process.env.FILING_TYPE;
    if (filingType !== "10-K" && filingType !== "10-Q")
      throw new Error("Invalid filing type");

    tickers = await getTickers();

    const dynamoCmd = new ScanCommand({
      TableName: "CompanyTickers",
    });

    /** @type {DynamoResponse} */
    const response = await dynamodb.send(dynamoCmd);

    const companies = response?.Items ?? [];

    for (const dbEntry of companies) {
      const ticker = dbEntry.ticker?.S;
      if (!ticker) continue;

      try {
        const filing = await getFiling(ticker, filingType);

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

    console.info("Completed all uploads.");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}
