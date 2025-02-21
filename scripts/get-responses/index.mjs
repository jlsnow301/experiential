import { BedrockAgentRuntimeClient } from "@aws-sdk/client-bedrock-agent-runtime";
// @ts-ignore
import pkg from "pg";
import { getQuestions, getResponses } from "./utils.mjs";
/** @import { Company } from "./types.mjs"; */

export async function handler() {
  console.log("Starting scheduled task");

  const agent = new BedrockAgentRuntimeClient();
  const client = new pkg.Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    const dbUrl = process.env.DATABASE_URL;
    const tableName = process.env.TABLE_NAME;
    if (!dbUrl || !tableName) {
      throw new Error("DATABASE_URL and TABLE_NAME must be set");
    }

    const questions = getQuestions();

    await client.connect();

    // Get all companies which have an "imperative" field that is empty string
    const res = await client.query(
      `SELECT id, ticker FROM ${tableName} WHERE imperative = ''`,
    );

    /** @type {Company[]} */
    const toProcess = res?.rows ?? [];

    console.log(`Processing ${process.env.LIMIT} companies`);
    for (const company of toProcess.slice(0, Number(process.env.LIMIT))) {
      const { id, ticker } = company;

      const responses = await getResponses(agent, questions, ticker);

      const sql = `UPDATE ${tableName}
        SET
          imperative = $1::text,
          financial = $2::text,
          people = $3::text,
          risks = $4::text,
          swot = $5::text
        WHERE id = $6
      `;

      await client.query(sql, [
        responses.imperative,
        responses.financial,
        responses.people,
        responses.risks,
        responses.swot,
        id,
      ]);

      console.log(`Updated ${id} with responses`);
    }

    await client.end();

    console.log("Completed processing companies");
    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Scheduled task completed successfully",
        timestamp: new Date().toISOString(),
      }),
    };
  } catch (error) {
    console.error("Error processing responses.");
    console.error(error);

    await client.end();
    process.exit(1);
  }
}

handler();
