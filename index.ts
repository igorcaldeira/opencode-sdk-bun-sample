import { createOpencodeClient } from "@opencode-ai/sdk";
import { healthHandler } from "./endpoints/health";
import { agentsHandler } from "./endpoints/agents";
import { askHandler } from "./endpoints/ask";
import { sessionsHandler } from "./endpoints/sessions";
import { sessionHandler } from "./endpoints/session";
import { corsHeaders } from "./utils/cors";
import { errorResponse } from "./utils/response";

const client = createOpencodeClient({
  baseUrl: "http://opencode-server:4096",
});

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    if (req.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === "/health" && req.method === "GET") {
      return healthHandler(req);
    }

    if (url.pathname === "/ask" && req.method === "POST") {
      return askHandler(req, client);
    }

    if (url.pathname === "/agents" && req.method === "GET") {
      return agentsHandler(req, client);
    }

    if (url.pathname === "/sessions" && req.method === "GET") {
      return sessionsHandler(req, client);
    }

    if (url.pathname.startsWith("/sessions/") && req.method === "GET") {
      const sessionId = url.pathname.split("/")[2];
      if (sessionId) {
        return sessionHandler(req, client, sessionId);
      }
    }

    return errorResponse("Not found", 404, {
      availableEndpoints: [
        "GET /health - Health check",
        "GET /agents - List available agents",
        "POST /ask - Ask a question (body: { question: string })",
        "GET /sessions - List all sessions",
        "GET /sessions/:id - Get a session by ID",
      ],
    });
  },
});

console.log(`🚀 Server running at http://localhost:${server.port}`);
console.log(`📝 Available endpoints:`);
console.log(`   GET  /health - Health check`);
console.log(`   GET  /agents - List available agents`);
console.log(`   POST /ask - Ask a question`);
console.log(`   GET  /sessions - List all sessions`);
console.log(`   GET  /sessions/:id - Get a session by ID`);
