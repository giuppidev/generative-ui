import { openai } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  tool,
  type UIMessage,
} from "ai";
import { weatherFor, weatherInputSchema } from "@/lib/weather";

export const maxDuration = 30;
export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY)
    return Response.json(
      { error: "OPENAI_API_KEY non configurata" },
      { status: 500 },
    );
  const body = (await req.json()) as { messages?: UIMessage[] };
  if (!Array.isArray(body.messages))
    return Response.json({ error: "Messaggi non validi" }, { status: 400 });

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system:
      "Sei un assistente meteo demo. Per ogni richiesta su una città usa getWeather. Rispondi in italiano e non inventare dati oltre al risultato del tool.",
    messages: convertToModelMessages(body.messages),
    stopWhen: stepCountIs(3),
    tools: {
      getWeather: tool({
        description: "Ottiene meteo e previsione deterministici per una città",
        inputSchema: weatherInputSchema,
        execute: async ({ city }) => weatherFor(city),
      }),
    },
  });

  return result.toUIMessageStreamResponse({
    onError: (error) =>
      error instanceof Error ? error.message : "Errore meteo",
  });
}
