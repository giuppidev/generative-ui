import {
  streamText,
  convertToModelMessages,
  stepCountIs,
  tool,
  type UIMessage,
} from "ai";
import { openai } from "@ai-sdk/openai";
import { productViewContextSchema } from "@/lib/catalog-state";
import {
  chartInputSchema,
  insightInputSchema,
  metricInputSchema,
  removeWidgetInputSchema,
  showTableControlsInputSchema,
  tableViewInputSchema,
} from "@/lib/widget-spec";

export const maxDuration = 30;
const BASE_PROMPT = `Sei il copilot di un catalogo e-commerce dimostrativo. La pagina contiene una tabella prodotti persistente e widget analitici.
Usa sempre i tool, senza preamboli, quando l'utente chiede una modifica.
- updateTableView modifica ricerca, filtri, colonne o ordinamento. Invia soltanto i campi da cambiare. Le categorie valide sono Electronics, Accessories, Audio, Furniture, Storage. Gli stati sono active, low_stock, out_of_stock.
- addChart, addMetric e addInsight aggiungono widget alla pagina sotto la tabella.
- showTableControls genera un configuratore interattivo esclusivamente dentro la chat. Usalo quando l'utente chiede di scegliere/configurare direttamente in chat.
- removeWidget rimuove un widget generato, mai la tabella.
Grafici e KPI vengono calcolati dal client sulla vista corrente. Per gli insight usa soltanto i valori numerici del contesto fornito: non inventare confronti, cause, percentuali o periodi temporali.
Dopo i tool rispondi con una sola frase breve in italiano.`;

export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY)
    return Response.json(
      { error: "OPENAI_API_KEY non configurata" },
      { status: 500 },
    );
  const body = (await req.json()) as {
    messages?: Array<UIMessage>;
    viewContext?: unknown;
  };
  const parsed = productViewContextSchema.safeParse(body.viewContext);
  if (!Array.isArray(body.messages) || !parsed.success)
    return Response.json(
      { error: "Richiesta o contesto pagina non validi" },
      { status: 400 },
    );
  const context = parsed.data;
  const system = `${BASE_PROMPT}\n\nCONTESTO CORRENTE (fonte di verità):\n${JSON.stringify(context)}`;

  const ack = (message: string) => ({ ok: true as const, message });

  const result = streamText({
    model: openai("gpt-4o"),
    system,
    messages: convertToModelMessages(body.messages),
    stopWhen: stepCountIs(5),
    tools: {
      updateTableView: tool({
        description:
          "Modifica in modo parziale la vista della tabella prodotti",
        inputSchema: tableViewInputSchema,
        execute: async () => ack("Vista aggiornata"),
      }),
      addChart: tool({
        description:
          "Aggiunge alla pagina un grafico reattivo basato sui prodotti visibili",
        inputSchema: chartInputSchema,
        execute: async ({ title }) => ack(`Grafico ${title} aggiunto`),
      }),
      addMetric: tool({
        description:
          "Aggiunge alla pagina un KPI reattivo basato sui prodotti visibili",
        inputSchema: metricInputSchema,
        execute: async ({ metric }) => ack(`KPI ${metric} aggiunto`),
      }),
      addInsight: tool({
        description: `Aggiunge un insight alla pagina. Numeri utilizzabili: ${JSON.stringify(context.summary)}`,
        inputSchema: insightInputSchema,
        execute: async ({ title }) => ack(`Insight ${title} aggiunto`),
      }),
      showTableControls: tool({
        description:
          "Mostra esclusivamente nella chat controlli interattivi sincronizzati per filtri e colonne",
        inputSchema: showTableControlsInputSchema,
        execute: async () => ack("Configuratore mostrato in chat"),
      }),
      removeWidget: tool({
        description:
          "Rimuove dalla pagina un widget generato per titolo o tipo; non può rimuovere la tabella",
        inputSchema: removeWidgetInputSchema,
        execute: async ({ target }) => ack(`Widget ${target} rimosso`),
      }),
    },
    onError: ({ error }) =>
      console.error("[chat]", error instanceof Error ? error.message : error),
  });
  return result.toUIMessageStreamResponse({
    onError: (error) =>
      error instanceof Error ? error.message : "Errore sconosciuto",
  });
}
