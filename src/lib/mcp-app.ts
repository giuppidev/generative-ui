import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createUIResource } from "@mcp-ui/server";
import {
  registerAppResource,
  registerAppTool,
} from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";

export const MCP_UI_URI = "ui://generative-ui/status-card.html" as const;
export const mcpCardInputSchema = z.object({
  project: z.string().min(2),
  health: z.enum(["healthy", "attention", "critical"]),
});
export function createDemoMcpServer() {
  const server = new McpServer({
    name: "generative-ui-demo",
    version: "1.0.0",
  });
  const ui = createUIResource({
    uri: MCP_UI_URI,
    encoding: "text",
    adapters: { mcpApps: { enabled: true } },
    content: {
      type: "rawHtml",
      htmlString: `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0;padding:22px;background:#f7f7fb;color:#202235;font:14px system-ui}.card{background:white;border:1px solid #dddff0;border-radius:18px;padding:22px;box-shadow:0 10px 30px #39307012}.tag{display:inline-block;padding:5px 9px;border-radius:99px;background:#e9e6ff;color:#5b46d8;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}.bars{display:grid;gap:8px;margin-top:20px}.bar{height:8px;border-radius:9px;background:#ececf4;overflow:hidden}.bar i{display:block;height:100%;background:#7257e9;border-radius:9px}h1{font-size:22px;margin:12px 0 4px}p{color:#67697b;margin:0;line-height:1.5}.boundary{margin-top:18px;border-top:1px dashed #ddd;padding-top:12px;font:11px ui-monospace;color:#777}</style></head><body><div class="card"><span class="tag">MCP resource</span><h1>Status distribuito</h1><p>Questo markup arriva dal server MCP, non dal bundle React dell’host.</p><div class="bars"><div class="bar"><i style="width:82%"></i></div><div class="bar"><i style="width:64%"></i></div><div class="bar"><i style="width:91%"></i></div></div><div class="boundary">ui://generative-ui/status-card.html · iframe sandbox</div></div></body></html>`,
    },
  });
  registerAppResource(
    server,
    "Status card",
    MCP_UI_URI,
    { description: "UI di stato distribuita dal server MCP" },
    async () => ({ contents: [ui.resource] }),
  );
  registerAppTool(
    server,
    "show_status_card",
    {
      title: "Mostra status card",
      description: "Restituisce lo stato di un progetto con una UI associata",
      inputSchema: mcpCardInputSchema.shape,
      _meta: { ui: { resourceUri: MCP_UI_URI } },
    },
    async (input) => ({
      content: [{ type: "text", text: `${input.project}: ${input.health}` }],
      structuredContent: input,
    }),
  );
  return server;
}
