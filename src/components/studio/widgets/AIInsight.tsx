'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, TrendingUp, AlertTriangle } from 'lucide-react'
import type { InsightSpec } from '@/lib/widget-spec'

const TONE = {
  info: { Icon: Sparkles, accent: 'border-l-primary', tint: 'text-primary' },
  success: { Icon: TrendingUp, accent: 'border-l-success', tint: 'text-success' },
  warning: { Icon: AlertTriangle, accent: 'border-l-warning', tint: 'text-warning' },
} as const

export function AIInsight({ config }: { config: InsightSpec['config'] }) {
  const { title, body, tone = 'info' } = config
  const { Icon, accent, tint } = TONE[tone]

  return (
    <Card className={`border-l-4 ${accent}`}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className={`h-4 w-4 ${tint}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">{body}</p>
      </CardContent>
    </Card>
  )
}
