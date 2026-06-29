"use server";
import { openai } from "@ai-sdk/openai";
import { streamUI } from "@ai-sdk/rsc";
import {
  comparisonSchema,
  roadmapSchema,
  type Comparison,
  type Roadmap,
} from "@/lib/rsc-spec";

function Skeleton() {
  return (
    <div className="animate-pulse space-y-3 rounded-2xl border bg-card p-6">
      <div className="h-5 w-1/3 rounded bg-muted" />
      <div className="grid gap-3 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
function ComparisonView({ data }: { data: Comparison }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <p className="font-mono text-[10px] uppercase tracking-[.16em] text-primary">
        RSC composed at runtime
      </p>
      <h2 className="mt-2 text-2xl font-semibold">{data.title}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((item) => (
          <article key={item.name} className="rounded-xl border p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{item.name}</h3>
              <span className="font-mono text-sm text-primary">
                {item.score}/100
              </span>
            </div>
            <div className="my-3 h-1.5 overflow-hidden rounded bg-muted">
              <div
                className="h-full bg-primary"
                style={{ width: `${item.score}%` }}
              />
            </div>
            <p className="text-sm leading-5 text-muted-foreground">
              {item.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
function RoadmapView({ data }: { data: Roadmap }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <p className="font-mono text-[10px] uppercase tracking-[.16em] text-primary">
        RSC composed at runtime
      </p>
      <h2 className="mt-2 text-2xl font-semibold">{data.title}</h2>
      <div className="mt-5 space-y-3">
        {data.steps.map((step, index) => (
          <article
            key={`${step.label}-${index}`}
            className="flex gap-4 rounded-xl border p-4"
          >
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs ${step.status === "done" ? "bg-success text-white" : step.status === "active" ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-medium">{step.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {step.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export async function generateRsc(prompt: string): Promise<React.ReactNode> {
  if (!process.env.OPENAI_API_KEY)
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        OPENAI_API_KEY non configurata
      </p>
    );
  try {
    const result = await streamUI({
      model: openai("gpt-4o-mini"),
      prompt,
      system:
        "Componi una sola interfaccia utile in italiano. Usa compareOptions per confronti e buildRoadmap per piani o sequenze. Sii concreto e conciso.",
      toolChoice: "required",
      tools: {
        compareOptions: {
          description: "Renderizza un confronto visuale tra opzioni",
          inputSchema: comparisonSchema,
          generate: async function* (data) {
            yield <Skeleton />;
            await new Promise((resolve) => setTimeout(resolve, 500));
            return <ComparisonView data={data} />;
          },
        },
        buildRoadmap: {
          description: "Renderizza una roadmap visuale",
          inputSchema: roadmapSchema,
          generate: async function* (data) {
            yield <Skeleton />;
            await new Promise((resolve) => setTimeout(resolve, 500));
            return <RoadmapView data={data} />;
          },
        },
      },
    });
    return result.value;
  } catch (error) {
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        {error instanceof Error ? error.message : "Generazione non riuscita"}
      </p>
    );
  }
}
