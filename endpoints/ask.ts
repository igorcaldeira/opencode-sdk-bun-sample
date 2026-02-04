import type { OpencodeClient } from "@opencode-ai/sdk";
import { successResponse, errorResponse } from "../utils/response";

interface AskRequest {
  question: string;
}

export async function askHandler(
  req: Request,
  client: OpencodeClient,
): Promise<Response> {
  try {
    const body = (await req.json()) as AskRequest;
    const { question } = body;

    if (!question) {
      return errorResponse("Question is required", 400);
    }

    const agents = await client.app.agents();
    const agentName = agents.data?.[0]?.name;

    if (!agentName) {
      return errorResponse("No agents available", 503);
    }

    const sessionResponse = await client.session.create({
      body: {
        title: `Question: ${question.substring(0, 50)}`,
      },
    });

    const sessionId = sessionResponse.data?.id;

    if (!sessionId) {
      return errorResponse("Failed to create session", 500);
    }

    const promptResponse = await client.session.prompt({
      path: {
        id: sessionId,
      },
      body: {
        agent: agentName,
        parts: [
          {
            type: "text",
            text: question,
          },
        ],
      },
    });

    console.log(
      "Prompt response:",
      JSON.stringify(promptResponse.data, null, 2),
    );

    const messages = promptResponse.data?.parts || [];
    const answer =
      messages
        .filter((part) => part.type === "text")
        .map((part) => (part as { text?: string }).text)
        .join("\n") || "No response";

    return successResponse({
      question,
      answer,
      agent: agentName,
      sessionId,
      timestamp: new Date().toISOString(),
      model: promptResponse.data?.info.modelID,
      debug: promptResponse.data,
    });
  } catch (error) {
    console.error("Error processing question:", error);
    return errorResponse(
      "Failed to process question",
      500,
      error instanceof Error ? error.message : "Unknown error",
    );
  }
}
