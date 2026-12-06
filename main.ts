// One Line, 2027 — a single bold prediction for the year ahead.
//
// The whole entry is one sentence. It is assembled from three small
// forecasts (crypto, commodities, workplace AI) and then written out
// to entry.txt under $MAKEFUN_OUTPUT_DIR, exactly as the bounty asks.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// ---------------------------------------------------------------------------
// The three forecasts
// ---------------------------------------------------------------------------

interface Forecast {
  subject: string;
  claim: string;
}

const forecasts: Forecast[] = [
  { subject: "Bitcoin", claim: "tops $250,000" },
  { subject: "gold", claim: "hits $5,000" },
  {
    subject: "your AI",
    claim: "files your performance review — and it is not kind",
  },
];

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

function renderForecast(forecast: Forecast): string {
  return `${forecast.subject} ${forecast.claim}`;
}

function renderLine(year: number, forecasts: Forecast[]): string {
  if (forecasts.length < 2) {
    throw new Error("Need at least two forecasts to build the line.");
  }
  const clauses = forecasts.map(renderForecast);
  const last = clauses.pop() as string;
  const body = clauses.join(", ");
  const line = `In ${year}, ${body}, and ${last}.`;
  if (!line.endsWith(".")) {
    throw new Error("Entry line must end with a period.");
  }
  return line;
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

function main(): void {
  const line = renderLine(2027, forecasts);
  const target = resolveOutputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
}

main();
