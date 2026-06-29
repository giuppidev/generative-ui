import { DemoShell } from "@/components/demos/DemoShell";
import { McpAppsDemo } from "@/components/demos/McpAppsDemo";
export default function Page() {
  return (
    <DemoShell
      eyebrow="MCP Apps · distributed UI"
      title="UI distribuita via protocollo"
      description="Un vero client MCP scopre un tool, legge la UI resource collegata e la monta attraverso AppRenderer."
      flow="MCP client → Streamable HTTP → tool + ui:// resource → AppRenderer → sandbox"
      note="@mcp-ui/* implementa MCP Apps insieme a @modelcontextprotocol/ext-apps. Il punto è distribuire UI di terze parti in sicurezza, non generarne di più."
    >
      <McpAppsDemo />
    </DemoShell>
  );
}
