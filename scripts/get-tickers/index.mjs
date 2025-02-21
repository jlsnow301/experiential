import pkg from "pg";
import { getTickers, toTitleCase } from "./utils.mjs";

const client = new pkg.Client({
  connectionString: process.env.DATABASE_URL,
});

export async function handler() {
  try {
    console.log("Scheduled execution started");

    const dbUrl = process.env.DATABASE_URL;
    const tableName = process.env.TABLE_NAME;

    if (!dbUrl || !tableName) {
      throw new Error("Missing db environment variables");
    }

    await client.connect();

    const limit = process.env.FETCH_LIMIT ?? 10;
    console.log(`Fetching tickers with limit ${limit}`);
    const tickers = await getTickers();

    const some = Object.entries(tickers).slice(0, Number(limit));

    const recordsToInsert = some
      .map(
        ([id, { cik_str, ticker, title }]) =>
          `(${id}, '${cik_str}', '${ticker}', '${toTitleCase(title)}')`,
      )
      .join(",");

    console.log("Inserting new tickers");
    const res = await client.query(
      `INSERT INTO ${tableName} (id, cik_str, ticker, title) VALUES ${recordsToInsert} ON CONFLICT (id) DO NOTHING`,
    );

    await client.end();

    console.log(`Upserted ${res.rowCount} tickers`);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: `Successfully processed and stored ${some.length} records`,
        timestamp: new Date().toISOString(),
      }),
    };
  } catch (error) {
    console.error("Error fetching tickers.");
    console.error(error);

    await client.end();
    process.exit(1);
  }
}
