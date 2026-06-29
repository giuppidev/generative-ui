"use client";
import { useEffect, useRef, useState } from "react";
import { CopilotChat, CopilotKit, useAgent } from "@copilotkit/react-core/v2";
import { Check, Circle, Radio, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  INITIAL_TASK_BOARD,
  normalizeTaskBoard,
  toggleTask,
  type TaskBoardState,
} from "@/lib/ag-ui-state";

type EventRow = { id: string; type: string; at: string };
function Board() {
  const { agent } = useAgent({ agentId: "taskAgent" });
  const [eventRows, setEventRows] = useState<EventRow[]>([]);
  const seen = useRef(new Set<string>());
  const raw = Object.keys(agent.state ?? {}).length
    ? agent.state
    : INITIAL_TASK_BOARD;
  const board = normalizeTaskBoard(raw);
  useEffect(() => {
    if (!Object.keys(agent.state ?? {}).length)
      agent.setState(INITIAL_TASK_BOARD);
  }, [agent]);
  useEffect(() => {
    const subscription = agent.subscribe({
      onEvent: ({ event }) => {
        const candidate = event as unknown as {
          type?: string;
          eventId?: string;
          messageId?: string;
        };
        const id =
          candidate.eventId ??
          `${candidate.type}-${candidate.messageId ?? ""}-${Date.now()}`;
        if (seen.current.has(id)) return;
        seen.current.add(id);
        setEventRows((rows) =>
          [
            {
              id,
              type: candidate.type ?? "event",
              at: new Date().toLocaleTimeString("it-IT"),
            },
            ...rows,
          ].slice(0, 12),
        );
      },
    });
    return () => subscription.unsubscribe();
  }, [agent]);
  const write = (next: TaskBoardState) => agent.setState(next);
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <div className="space-y-5">
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Focus condiviso</p>
              <h2 className="text-2xl font-semibold">{board.focus}</h2>
            </div>
            <span
              className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs ${agent.isRunning ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}
            >
              <Radio
                className={`h-3 w-3 ${agent.isRunning ? "animate-pulse" : ""}`}
              />
              {agent.isRunning ? "eventi in streaming" : "in attesa"}
            </span>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${board.progress}%` }}
            />
          </div>
          <p className="mt-2 text-right font-mono text-xs text-muted-foreground">
            {board.progress}%
          </p>
          <div className="mt-5 space-y-2">
            {board.tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => write(toggleTask(board, task.id))}
                className="flex w-full items-center gap-3 rounded-xl border p-3 text-left transition hover:border-primary/40"
              >
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full ${task.done ? "bg-success text-white" : "bg-muted text-muted-foreground"}`}
                >
                  {task.done ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Circle className="h-3.5 w-3.5" />
                  )}
                </span>
                <span
                  className={
                    task.done ? "text-muted-foreground line-through" : ""
                  }
                >
                  {task.title}
                </span>
                <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                  UI → agent
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => write({ ...board, focus: "Consegna" })}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Focus: consegna
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => write(INITIAL_TASK_BOARD)}
            >
              Reset stato
            </Button>
          </div>
        </section>
        <section className="rounded-2xl border bg-card p-5">
          <h3 className="font-semibold">Event stream</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Eventi deduplicati osservati dal client AG-UI.
          </p>
          <div className="mt-3 space-y-1 font-mono text-xs">
            {eventRows.length ? (
              eventRows.map((row) => (
                <div
                  key={row.id}
                  className="flex justify-between rounded bg-muted px-2 py-1.5"
                >
                  <span>{row.type}</span>
                  <span className="text-muted-foreground">{row.at}</span>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">Nessun evento ricevuto.</p>
            )}
          </div>
        </section>
      </div>
      <section className="min-h-[620px] overflow-hidden rounded-2xl border bg-card shadow-sm">
        <CopilotChat
          agentId="taskAgent"
          labels={{
            welcomeMessageText:
              "Gestisco la stessa task board. Prova: “Aggiungi due task e completa il prototipo”.",
            chatInputPlaceholder: "Modifica la task board…",
          }}
        />
      </section>
    </div>
  );
}
export function AgUiDemo() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="taskAgent">
      <Board />
    </CopilotKit>
  );
}
