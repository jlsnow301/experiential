// "use server";

// import { env } from "@/env";
// import {
//   BedrockAgentRuntimeClient,
//   RetrieveAndGenerateCommand,
// } from "@aws-sdk/client-bedrock-agent-runtime";
// import { z } from "zod";

// type AiReply = {
//   message: string;
//   sessionId: string;
// };

// const requestSchema = z.object({
//   company: z.string().min(1).max(10),
//   query: z.string().min(1),
//   sessionId: z.string().optional(),
// });

// type ChatRequest = z.infer<typeof requestSchema>;

// const client = new BedrockAgentRuntimeClient({
//   region: env.AWS_REGION,
//   credentials: {
//     accessKeyId: env.AWS_ACCESS_KEY_ID,
//     secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
//   },
// });

// /** Server side API to reach out to bedrock */
// export async function postChat(req: ChatRequest): Promise<AiReply> {
//   const validated = requestSchema.parse(req);

//   const { company, sessionId, query } = validated;

//   const command = new RetrieveAndGenerateCommand({
//     // We're assigned this after the first message
//     sessionId,
//     input: {
//       text: query,
//     },
//     retrieveAndGenerateConfiguration: {
//       type: "KNOWLEDGE_BASE",
//       knowledgeBaseConfiguration: {
//         knowledgeBaseId: env.KNOWLEDGE_BASE_ID,
//         // No functionality to change model yet, change when that's added
//         modelArn: `arn:aws:bedrock:${env.AWS_REGION}:484907518535:inference-profile/us.anthropic.claude-3-5-haiku-20241022-v1:0`,
//         retrievalConfiguration: {
//           vectorSearchConfiguration: {
//             filter: {
//               equals: {
//                 key: "company",
//                 value: company.toUpperCase(),
//               },
//             },
//           },
//         },
//       },
//     },
//   });

//   const response = await client.send(command);

//   const message = response.output?.text;
//   const id = response.sessionId;
//   if (!message || !id) throw new Error("Invalid response from bedrock");

//   return {
//     message,
//     sessionId: id,
//   };
// }
