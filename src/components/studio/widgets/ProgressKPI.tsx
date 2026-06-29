'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ProgressSpec } from '@/lib/widget-spec'

export function ProgressKPI({ config }: { config: ProgressSpec['config'] }) {
  const { title, value, target, color = '#8b6cff' } = config
  const pct = Math.max(0, Math.min(100, value))

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-2xl font-semibold tabular">{pct}%</span>
          {target !== undefined && (
            <span className="font-mono text-xs text-muted-foreground tabular">obiettivo {target}%</span>
          )}
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
      </CardContent>
    </Card>
  )
}
