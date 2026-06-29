"use client";
import { useEffect, useState } from "react";
import { AppRenderer } from "@mcp-ui/client";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { Loader2, Network, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MCP_UI_URI } from "@/lib/mcp-app";

type Phase = "connecting" | "ready" | "calling" | "rendered" | "error";
export function McpAppsDemo() {
  const [client, setClient] = useState<Client | null>(null);
  const [result, setResult] = useState<CallToolResult>();
  const [html, setHtml] = useState<string>();
  const [phase, setPhase] = useState<Phase>("connecting");
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    const instance = new Client(
      { name: "generative-ui-host", version: "1.0.0" },
      { capabilities: {} },
    );
    const transport = new StreamableHTTPClientTransport(
      new URL("/api/mcp", window.location.origin),
    );
    instance
      .connect(transport)
      .then(() => {
        if (active) {
          setClient(instance);
          setPhase("ready");
        }
      })
      .catch((reason) => {
        if (active) {
          setError(reason instanceof Error ? reason.message : String(reason));
          setPhase("error");
        }
      });
    return () => {
      active = false;
      void instance.close();
    };
  }, []);
  const call = async () => {
    if (!client) return;
    setPhase("calling");
    setError("");
    try {
      const response = await client.callTool({
        name: "show_status_card",
        arguments: { project: "Gallery release", health: "healthy" },
      });
      const resource = await client.readResource({ uri: MCP_UI_URI });
      const content = resource.contents[0];
      if (!content || !("text" in content))
        throw new Error("La UI resource non contiene HTML testuale");
      setHtml(content.text);
      setResult(response as CallToolResult);
      setPhase("rendered");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
      setPhase("error");
    }
  };
  return (
    <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
      <aside className="rounded-2xl border bg-card p-5">
        <div className="flex items-center gap-2">
          <Network className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Host MCP minimale</h2>
        </div>
        <ol className="mt-5 space-y-3 text-sm">
          {[
            "initialize",
            "tools/list + metadata UI",
            "tools/call",
            "resources/read",
            "render in sandbox",
          ].map((label, index) => (
            <li key={label} className="flex gap-3">
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${phase === "rendered" || (index === 0 && phase !== "connecting") || (index < 3 && phase === "calling") ? "bg-success text-white" : "bg-muted text-muted-foreground"}`}
              >
                {index + 1}
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ol>
        <Button
          onClick={call}
          disabled={!client || phase === "calling"}
          className="mt-6 w-full"
        >
          {phase === "connecting" || phase === "calling" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          Chiama il tool
        </Button>
        {error && (
          <p className="mt-3 rounded-lg bg-destructive/10 p-3 text-xs text-destructive">
            {error}
          </p>
        )}
        <div className="mt-5 rounded-xl bg-muted p-3 font-mono text-[10px] leading-5 text-muted-foreground">
          tool._meta.ui.resourceUri
          <br />
          {MCP_UI_URI}
        </div>
      </aside>
      <section className="min-h-[520px] rounded-2xl border bg-card p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between border-b pb-3">
          <div>
            <p className="text-sm font-medium">Sandbox boundary</p>
            <p className="text-xs text-muted-foreground">
              Host React fuori · resource MCP dentro
            </p>
          </div>
          <span className="rounded-full bg-warning/10 px-2 py-1 font-mono text-[10px] text-warning">
            iframe sandbox
          </span>
        </div>
        {result && html ? (
          <AppRenderer
            html={html}
            toolName="show_status_card"
            toolResourceUri={MCP_UI_URI}
            toolInput={{ project: "Gallery release", health: "healthy" }}
            toolResult={result}
            sandbox={{
              url: new URL("/sandbox_proxy.html", window.location.origin),
            }}
            hostContext={{ theme: "light" }}
            onError={(reason) => {
              setError(reason.message);
              setPhase("error");
            }}
          />
        ) : (
          <div className="grid min-h-[430px] place-items-center rounded-xl border border-dashed text-sm text-muted-foreground">
            {phase === "connecting"
              ? "Connessione MCP…"
              : "Invoca il tool per caricare la UI resource."}
          </div>
        )}
      </section>
    </div>
  );
}
