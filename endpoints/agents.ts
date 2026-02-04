import type { OpencodeClient } from "@opencode-ai/sdk";
import { successResponse, errorResponse } from "../utils/response";

export async function agentsHandler(
  req: Request,
  client: OpencodeClient,
): Promise<Response> {
  try {
    const agents = await client.app.agents();
    return successResponse(agents.data);
  } catch (error) {
    return errorResponse("Failed to fetch agents");
  }
}
