# Generative UI Field Guide

Una gallery Next.js con cinque implementazioni live che mostrano significati diversi di “Generative UI”. La distinzione centrale è fra ciò che decide il modello, ciò che passa sul protocollo e il codice che viene infine renderizzato.

| Route | Pattern | Il modello decide | Render |
|---|---|---|---|
| `/demos/custom-studio` | Studio custom | widget e trasformazioni | registry React locale |
| `/demos/ai-sdk-tools` | AI SDK tool calling | tool e argomenti | switch su `tool-<name>` |
| `/demos/ag-ui-shared-state` | CopilotKit / AG-UI | aggiornamenti di stato | UI React sincronizzata |
| `/demos/mcp-apps` | MCP Apps | tool da invocare | resource remota in iframe |
| `/demos/ai-sdk-rsc` | `streamUI` sperimentale | RSC e props allow-listed | React Server Components |

Lo Studio originale e la demo AI SDK tools sono **constrained UI**: il modello non scrive React. Anche `streamUI` compone componenti registrati, non esegue codice arbitrario generato dal modello.

## Setup

Richiede Node.js 20+ e pnpm.

```bash
pnpm install
```

Creare `.env.local`:

```env
OPENAI_API_KEY=sk-...
```

Avviare la gallery:

```bash
pnpm dev
```

Aprire [http://localhost:3000](http://localhost:3000). La demo MCP non usa il modello; le altre mostrano un errore locale e isolato se la chiave non è configurata.

## Architetture

### AI SDK tools

`useChat` invia i messaggi a `streamText`. Il tool meteo produce JSON validato e il client mappa `part.type === "tool-getWeather"` a un componente React predefinito.

### AG-UI shared state

CopilotKit v2 collega `useAgent` a un `BuiltInAgent` in-process attraverso il runtime Next.js. Snapshot, delta, messaggi e lifecycle viaggiano come eventi AG-UI/SSE. UI e agente possono modificare la stessa task board.

### MCP Apps

Un endpoint MCP Streamable HTTP registra un tool con `registerAppTool` e una resource `ui://` creata da `createUIResource`. Un client MCP reale esegue initialize, tool call e resource read; `AppRenderer` monta l’HTML in un iframe sandboxato. `@mcp-ui/*` implementa lo standard MCP Apps insieme a `@modelcontextprotocol/ext-apps`.

### AI SDK RSC

Una Server Action usa `streamUI`. Il `generate` async generator restituisce prima uno skeleton e poi un RSC. È un’API sperimentale: abort, remount/flicker, determinismo, accessibilità e costo per render sono trade-off espliciti.

## Verifica

```bash
pnpm test
pnpm build
```
