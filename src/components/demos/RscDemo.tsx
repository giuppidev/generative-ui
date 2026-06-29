"use client";
import { useState, useTransition } from "react";
import { Braces, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { generateRsc } from "@/app/demos/ai-sdk-rsc/actions";

export function RscDemo() {
  const [prompt, setPrompt] = useState(
    "Confronta tre strategie per lanciare una nuova app",
  );
  const [node, setNode] = useState<React.ReactNode>();
  const [pending, startTransition] = useTransition();
  return (
    <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
      <aside className="rounded-2xl border bg-card p-5">
        <Braces className="h-6 w-6 text-primary" />
        <h2 className="mt-3 font-semibold">Server Action + streamUI</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Il modello seleziona uno dei generatori RSC allow-listed e ne compila
          le props. Il generator produce prima lo skeleton, poi il componente
          finale.
        </p>
        <form
          className="mt-5 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (prompt.trim())
              startTransition(async () => setNode(await generateRsc(prompt)));
          }}
        >
          <Input
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            disabled={pending}
          />
          <Button className="w-full" disabled={pending || !prompt.trim()}>
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Componi UI
          </Button>
        </form>
        <div className="mt-5 rounded-xl bg-warning/10 p-3 text-xs leading-5 text-warning">
          Sperimentale: abort limitato, possibili flicker/remount, accessibilità
          da verificare e una chiamata modello per render.
        </div>
      </aside>
      <section className="min-h-[500px] rounded-2xl border bg-card/50 p-5">
        {node ?? (
          <div className="grid min-h-[455px] place-items-center rounded-xl border border-dashed text-center text-sm text-muted-foreground">
            <div>
              <Braces className="mx-auto mb-3 h-8 w-8 text-primary" />
              Il risultato RSC apparirà qui.
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
