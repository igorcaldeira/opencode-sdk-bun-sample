import { successResponse } from "../utils/response";

export async function healthHandler(req: Request): Promise<Response> {
  return successResponse({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
}
