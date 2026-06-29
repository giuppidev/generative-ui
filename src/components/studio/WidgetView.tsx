'use client'

import type { WidgetSpec } from '@/lib/widget-spec'
import { ChartWidget } from './widgets/ChartWidget'
import { MetricWidget } from './widgets/MetricWidget'
import { TableWidget } from './widgets/TableWidget'
import { ProgressKPI } from './widgets/ProgressKPI'
import { ActivityList } from './widgets/ActivityList'
import { AIInsight } from './widgets/AIInsight'
import type { Product } from '@/lib/mock-data'

// Mappa la widget-spec (discriminated union) al componente reale.
// Lo switch sfrutta il narrowing di TypeScript su `kind`: ogni ramo è type-safe.
export function WidgetView({ spec, products = [] }: { spec: WidgetSpec; products?: Array<Product> }) {
  switch (spec.kind) {
    case 'chart':
      return <ChartWidget config={spec.config} products={products} />
    case 'metric':
      return <MetricWidget config={spec.config} products={products} />
    case 'table':
      return <TableWidget config={spec.config} />
    case 'progress':
      return <ProgressKPI config={spec.config} />
    case 'activity':
      return <ActivityList config={spec.config} />
    case 'insight':
      return <AIInsight config={spec.config} />
  }
}
