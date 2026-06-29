'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, Circle, Clock } from 'lucide-react'
import type { ActivitySpec } from '@/lib/widget-spec'

const STATUS_ICON = {
  done: CheckCircle2,
  active: Clock,
  pending: Circle,
} as const

const STATUS_COLOR = {
  done: 'text-success',
  active: 'text-primary',
  pending: 'text-muted-foreground',
} as const

export function ActivityList({ config }: { config: ActivitySpec['config'] }) {
  const { title, items } = config

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map((item, index) => {
            const status = item.status ?? 'pending'
            const Icon = STATUS_ICON[status]
            return (
              <li key={index} className="flex items-start gap-3">
                <Icon className={`h-4 w-4 mt-0.5 flex-shrink-0 ${STATUS_COLOR[status]}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium leading-tight">{item.label}</p>
                  {item.detail && <p className="text-xs text-muted-foreground">{item.detail}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
