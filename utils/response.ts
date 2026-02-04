import { corsHeaders } from "./cors";

export function successResponse(data: unknown, status: number = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export function errorResponse(
  message: string,
  status: number = 500,
  details?: unknown,
): Response {
  const errorData = details ? { error: message, details } : { error: message };

  return new Response(JSON.stringify(errorData), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
