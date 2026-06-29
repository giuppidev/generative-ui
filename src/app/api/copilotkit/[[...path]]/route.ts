import {
  BuiltInAgent,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "openai/gpt-4o-mini",
  maxSteps: 5,
  prompt: `Sei un project copilot dentro una demo AG-UI. Gestisci esclusivamente lo stato condiviso della task board.
Lo stato contiene tasks [{id,title,done}], progress 0-100 e focus. Quando l'utente chiede modifiche usa sempre gli state tools AGUISendStateSnapshot o AGUISendStateDelta. Mantieni ID brevi e stabili, ricalcola progress dalla percentuale di task completati e descrivi brevemente cosa hai cambiato. Esegui più aggiornamenti progressivi quando la richiesta contiene più passi, per rendere visibile lo streaming di eventi.`,
});
const runtime = new CopilotRuntime({ agents: { taskAgent: agent } });
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
  mode: "single-route",
});

async function handle(req: Request) {
  if (!process.env.OPENAI_API_KEY)
    return Response.json(
      { error: "OPENAI_API_KEY non configurata" },
      { status: 500 },
    );
  return handler(req);
}
export const GET = handle;
export const POST = handle;
export const DELETE = handle;
export const OPTIONS = handle;
