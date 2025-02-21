import { RetrieveAndGenerateCommand } from "@aws-sdk/client-bedrock-agent-runtime";
/** @import { Questionnaire } from "./types.mjs" */

/** @type {Questionnaire} */
const defaultResponses = {
  imperative: "",
  risks: "",
  financial: "",
  people: "",
  swot: "",
};

/**
 * Procedural function to query the AI with each question
 * @param {any} agent
 * @param {Questionnaire} queries
 * @param {string} ticker
 * @returns {Promise<Questionnaire>}
 */
export async function getResponses(agent, queries, ticker) {
  let sessionId;

  /** @type {Questionnaire} */
  const responses = { ...defaultResponses };

  for (const [key, query] of Object.entries(queries)) {
    const command = buildCommand(query, ticker, sessionId);

    try {
      const response = await agent.send(command);
      if (!sessionId) {
        sessionId = response.sessionId;
      }

      const text = response.output?.text ?? "";

      // @ts-ignore Object.entries doesn't return a keyof Questionnaire!!
      responses[key] = text;
    } catch (error) {
      console.error(error);

      // Basically just skip
      return defaultResponses;
    }
  }

  return responses;
}

/**
 * @param {string} query
 * @param {string} ticker
 * @param {string | undefined} sessionId
 * @returns {RetrieveAndGenerateCommand}
 */
function buildCommand(query, ticker, sessionId) {
  return new RetrieveAndGenerateCommand({
    sessionId,
    input: {
      text: query,
    },
    retrieveAndGenerateConfiguration: {
      type: "KNOWLEDGE_BASE",
      knowledgeBaseConfiguration: {
        knowledgeBaseId: process.env.KNOWLEDGE_BASE_ID,
        modelArn: `arn:aws:bedrock:${process.env.AWS_REGION}:484907518535:${process.env.MODEL_ARN}`,
        retrievalConfiguration: {
          vectorSearchConfiguration: {
            filter: {
              equals: {
                key: "company",
                value: ticker.toUpperCase(),
              },
            },
          },
        },
      },
    },
  });
}

/**
 * Function to grab all the questions from the environment variables
 * @returns {Questionnaire}
 */
export function getQuestions() {
  const imperative = process.env.QUERY_IMPERATIVE;
  const risks = process.env.QUERY_RISKS;
  const financial = process.env.QUERY_FINANCIAL;
  const people = process.env.QUERY_PEOPLE;
  const swot = process.env.QUERY_SWOT;

  if (!imperative || !risks || !financial || !people || !swot) {
    throw new Error("Missing query environment variables");
  }

  return { imperative, risks, financial, people, swot };
}
