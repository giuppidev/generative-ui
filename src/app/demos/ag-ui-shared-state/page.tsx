import { DemoShell } from "@/components/demos/DemoShell";
import { AgUiDemo } from "@/components/demos/AgUiDemo";
export default function Page() {
  return (
    <DemoShell
      eyebrow="CopilotKit · AG-UI"
      title="Stato condiviso bidirezionale"
      description="La task board e l’agente leggono e scrivono lo stesso stato. Puoi completare task mentre la run è ancora attiva."
      flow="UI ⇄ useAgent ⇄ runtime Next.js ⇄ AG-UI SSE ⇄ BuiltInAgent"
      note="Qui il salto è nel trasporto: stato vivo, lifecycle ed eventi. Il codice visuale resta un componente React scritto in anticipo."
    >
      <AgUiDemo />
    </DemoShell>
  );
}
