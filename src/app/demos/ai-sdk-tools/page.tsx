import { DemoShell } from "@/components/demos/DemoShell";
import { WeatherDemo } from "@/components/demos/WeatherDemo";
export default function Page() {
  return (
    <DemoShell
      eyebrow="AI SDK · constrained components"
      title="Tool → componente"
      description="Un widget meteo in chat costruito con useChat e streamText. I dati sono strutturati; il componente è predefinito."
      flow="prompt → streamText → getWeather → tool-getWeather → WeatherCard"
      note="Il modello sceglie il tool e ne produce gli argomenti. Non genera JSX, CSS o componenti."
    >
      <WeatherDemo />
    </DemoShell>
  );
}
