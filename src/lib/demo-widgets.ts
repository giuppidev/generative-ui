import type { WidgetSpec } from './widget-spec'

// Widget di esempio per provare la UI senza chiamare il modello (utile quando la
// API key OpenAI non è disponibile / senza credito). Uno per ogni tipo.
export const DEMO_WIDGETS: Array<WidgetSpec> = [
  { id: 'demo-metric', kind: 'metric', config: { metric: 'total_revenue' } },
  {
    id: 'demo-chart',
    kind: 'chart',
    config: { title: 'Vendite per categoria', template: 'sales_by_category', color: '#3b82f6' },
  },
  {
    id: 'demo-progress',
    kind: 'progress',
    config: { title: 'Obiettivo trimestrale', value: 72, target: 100, color: '#10b981' },
  },
  {
    id: 'demo-insight',
    kind: 'insight',
    config: {
      title: 'Trend in crescita',
      body: 'Le vendite sono cresciute del 20% rispetto al mese scorso, trainate da Electronics.',
      tone: 'success',
    },
  },
  {
    id: 'demo-activity',
    kind: 'activity',
    config: {
      title: 'Attività recenti',
      items: [
        { label: 'Report Q3 pubblicato', detail: '2 ore fa', status: 'done' },
        { label: 'Revisione budget marketing', detail: 'in corso', status: 'active' },
        { label: 'Onboarding nuovo cliente', detail: 'domani', status: 'pending' },
      ],
    },
  },
  { id: 'demo-table', kind: 'table', config: { dataset: 'products' } },
]
