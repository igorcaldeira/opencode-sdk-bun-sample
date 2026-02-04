import type { OpencodeClient } from "@opencode-ai/sdk";
import { successResponse, errorResponse } from "../utils/response";

export async function sessionsHandler(
  req: Request,
  client: OpencodeClient,
): Promise<Response> {
  try {
    const sessions = await client.session.list();
    return successResponse(sessions.data || []);
  } catch (error) {
    return errorResponse("Failed to fetch sessions", 500);
  }
}
