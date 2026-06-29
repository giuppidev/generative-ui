import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pinna la root del workspace a questo progetto: evita che Next la inferisca da
  // lockfile presenti in cartelle superiori (es. un bun.lockb nella home).
  outputFileTracingRoot: path.join(__dirname),
  // Il runtime gira solo lato Node: lasciarlo esterno evita che webpack analizzi
  // adapter opzionali (Express, LangChain, telemetry) non usati dalla demo.
  serverExternalPackages: ["@copilotkit/runtime"],
  // Gli SDK dimostrativi (CopilotKit + MCP Apps) hanno grafi server ampi.
  // Un solo worker evita picchi di memoria durante il build locale/CI.
  experimental: {
    cpus: 1,
    workerThreads: false,
    webpackMemoryOptimizations: true,
  },
};

export default nextConfig;
