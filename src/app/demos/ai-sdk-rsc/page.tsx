import { DemoShell } from "@/components/demos/DemoShell";
import { RscDemo } from "@/components/demos/RscDemo";
export default function Page() {
  return (
    <DemoShell
      eyebrow="AI SDK RSC · experimental"
      title="Composizione UI a runtime"
      description="streamUI esegue un generator sul server: yield di uno stato loading, quindi ritorno di un React Server Component."
      flow="prompt → Server Action → streamUI → tool.generate() → streamed RSC"
      note="Il modello compone scegliendo componenti e props allow-listed: non scrive React arbitrario. Il costo è minore determinismo, più verifiche di sicurezza/accessibilità e una generazione per render."
    >
      <RscDemo />
    </DemoShell>
  );
}
