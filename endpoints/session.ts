import type { OpencodeClient } from "@opencode-ai/sdk";
import { successResponse, errorResponse } from "../utils/response";

export async function sessionHandler(
  req: Request,
  client: OpencodeClient,
  sessionId: string,
): Promise<Response> {
  try {
    const session = await client.session.get({
      path: {
        id: sessionId,
      },
    });

    if (!session.data) {
      return errorResponse("Session not found", 404);
    }

    return successResponse(session.data);
  } catch (error) {
    return errorResponse(
      "Failed to fetch session",
      500,
      error instanceof Error ? error.message : "Unknown error",
    );
  }
}
