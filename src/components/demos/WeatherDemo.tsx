"use client";
import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { Cloud, CloudRain, Loader2, Send, Sun, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { weatherResultSchema, type WeatherResult } from "@/lib/weather";

type ToolPart = {
  type: string;
  state?: string;
  output?: unknown;
  input?: unknown;
};
export function weatherFromPart(part: ToolPart): WeatherResult | null {
  if (part.type !== "tool-getWeather" || part.state !== "output-available")
    return null;
  const parsed = weatherResultSchema.safeParse(part.output);
  return parsed.success ? parsed.data : null;
}
function WeatherCard({ data }: { data: WeatherResult }) {
  const Icon =
    data.condition === "sunny"
      ? Sun
      : data.condition === "rainy"
        ? CloudRain
        : data.condition === "windy"
          ? Wind
          : Cloud;
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center justify-between bg-primary/5 p-5">
        <div>
          <p className="text-sm text-muted-foreground">Meteo deterministico</p>
          <h3 className="text-2xl font-semibold">{data.city}</h3>
        </div>
        <Icon className="h-10 w-10 text-primary" />
      </div>
      <div className="grid grid-cols-3 gap-3 p-5">
        <div>
          <p className="text-3xl font-semibold tabular">{data.temperature}°</p>
          <p className="text-xs text-muted-foreground">temperatura</p>
        </div>
        <div>
          <p className="text-lg font-medium tabular">{data.humidity}%</p>
          <p className="text-xs text-muted-foreground">umidità</p>
        </div>
        <div>
          <p className="text-lg font-medium tabular">{data.windKph} km/h</p>
          <p className="text-xs text-muted-foreground">vento</p>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t">
        {data.forecast.map((item) => (
          <div key={item.day} className="p-3 text-center text-xs">
            <p className="text-muted-foreground">{item.day}</p>
            <p className="mt-1 font-medium tabular">
              {item.low}° / {item.high}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
function Part({ part }: { part: UIMessage["parts"][number] }) {
  if (part.type === "text")
    return part.text ? <p className="text-sm leading-6">{part.text}</p> : null;

  if (part.type === "tool-getWeather") {
    const toolPart = part as ToolPart;
    const data = weatherFromPart(toolPart);
    if (data) return <WeatherCard data={data} />;
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        Il modello sta compilando gli argomenti del tool…
      </div>
    );
  }
  return null;
}
export function WeatherDemo() {
  const [input, setInput] = useState("Che tempo fa a Roma?");
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/demos/ai-sdk-tools" }),
  });
  const busy = status === "submitted" || status === "streaming";
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="min-h-[420px] space-y-4 rounded-2xl border bg-card p-5">
        {messages.length === 0 ? (
          <div className="grid min-h-[360px] place-items-center rounded-xl border border-dashed text-center text-muted-foreground">
            <div>
              <Cloud className="mx-auto mb-3 h-8 w-8 text-primary" />
              <p>
                Invia una città per vedere una tool-part diventare un widget.
              </p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === "user"
                  ? "ml-auto max-w-xl rounded-xl bg-primary px-4 py-3 text-primary-foreground"
                  : "max-w-2xl space-y-3"
              }
            >
              {message.parts.map((part, index) => (
                <Part key={index} part={part} />
              ))}
            </div>
          ))
        )}
        {error && (
          <p className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
            {error.message}
          </p>
        )}
      </section>
      <aside className="rounded-2xl border bg-card p-5">
        <h2 className="font-semibold">Prova il flusso</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Il server restituisce JSON validato. Questo switch client possiede il
          markup del widget.
        </p>
        <form
          className="mt-5 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim() && !busy) {
              sendMessage({ text: input });
              setInput("");
            }
          }}
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={busy}
          />
          <Button className="w-full" disabled={busy || !input.trim()}>
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            Invia
          </Button>
        </form>
        <pre className="mt-5 overflow-auto rounded-xl bg-muted p-4 text-xs leading-5">{`switch (part.type) {\n  case 'tool-getWeather':\n    return <WeatherCard data={part.output} />\n}`}</pre>
      </aside>
    </div>
  );
}
