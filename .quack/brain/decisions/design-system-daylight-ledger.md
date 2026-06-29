---
type: decision
project: generative-ui
created: 2026-06-28
updated: 2026-06-29
tags: [design, ui, theme, tailwind, light-mode]
---

# Decision: "Daylight Ledger" design system

The Studio UI was a stock shadcn neutral theme (white, flat, no app chrome — "white and empty"). Reskinned into an e-commerce ops-console look. First built dark ("Midnight Ledger"), then the user asked for **light mode** → "Daylight Ledger". Single LIGHT theme.

## Direction
Cool off-white canvas + white panels, with **semantic data coding** (color carries meaning, not decoration):
- **indigo** `#6D5EF6` = brand / AI / interactive
- **green** `hsl(152 58% 36%)` = money / positive
- **amber** `hsl(33 90% 42%)` = low stock
- **coral** `hsl(353 72% 52%)` = critical / destructive

Single light theme only — `:root` holds the light tokens (no `prefers-color-scheme` flip). Tokens defined as wrapped `hsl(...)` values in `globals.css` so Tailwind v4 opacity modifiers (`bg-primary/10`) work. Canvas `hsl(228 28% 97%)`, cards white, faint indigo/cyan radial wash on body so it never reads flat-white.

## Typography
Geist Sans for UI, **Geist Mono for every number and system label** (prices, stock, revenue, KPIs, eyebrows). `font-mono tabular` (`.tabular` util = tabular-nums) for figures → instrument-panel readout. Both fonts already wired via CSS vars in `layout.tsx`.

## Structure (app chrome added)
- `src/components/studio/Sidebar.tsx` — left nav rail (brand "Bottega", sections, Catalogo active). Nav items decorative/plausible; only Catalogo is the real workspace.
- `src/components/studio/Topbar.tsx` — breadcrumb · ⌘K hint · notifications · avatar.
- `Canvas.tsx` — page header + **KPI command strip** (revenue/sales/inventory/critical via `summarizeProducts`).
- Shell in `Studio.tsx`: `[Sidebar][ Topbar + Canvas ][ChatPanel]`.

## Signature
The **Copilot panel** (`ChatPanel.tsx`) — accent top-glow (`.copilot-glow` util in globals), "● online" status, indigo identity. Boldness concentrated here; everything else stays quiet.

## Gotchas
- Recharts needs explicit styling for the theme: axis/grid stroke + light `contentStyle` w/ shadow on `<Tooltip>`, pie `Cell` stroke = white. Hardcoded hsl in `ChartWidget.tsx` (AXIS/GRID consts + COLORS array).
- Status badges use custom className tints (not Badge variants) — `STATUS_BADGE` map in `CatalogTable.tsx`.
- On light, full-color glow halos (`shadow-[0_0_Npx_var(--primary)]`) look heavy → use `shadow-lg shadow-primary/30` instead. Applied to Sidebar brand mark + ChatPanel avatar.
- `prefers-reduced-motion` block in globals disables the live-status ping / spinners.

Verified: `tsc --noEmit` clean, 7/7 tests pass, dev compiles 200.
