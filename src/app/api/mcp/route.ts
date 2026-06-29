import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createDemoMcpServer } from "../../../lib/mcp-app";

async function handle(req: Request) {
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  const server = createDemoMcpServer();
  await server.connect(transport);
  return transport.handleRequest(req);
}
export const POST = handle;
export const GET = handle;
export const DELETE = handle;
