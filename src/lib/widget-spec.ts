import { z } from 'zod'
import { PRODUCT_COLUMNS, SORT_FIELDS } from './catalog-state'

export const chartInputSchema = z.object({
  title: z.string().describe('Titolo breve del grafico'),
  description: z.string().optional(),
  template: z.enum(['sales_by_category', 'revenue_by_category', 'top_products', 'status_distribution']),
  color: z.string().optional().describe('Colore esadecimale'),
})

export const metricInputSchema = z.object({
  metric: z.enum(['total_sales', 'total_revenue', 'inventory_value', 'low_stock_count', 'result_count']),
  title: z.string().optional(),
})

export const insightInputSchema = z.object({
  title: z.string(),
  body: z.string().describe('Insight basato esclusivamente sui numeri presenti nel contesto'),
  tone: z.enum(['info', 'success', 'warning']).optional(),
})

export const tableViewInputSchema = z.object({
  query: z.string().optional().describe('Ricerca libera; stringa vuota per rimuoverla'),
  categoryFilters: z.array(z.string()).optional().describe('Lista completa; array vuoto per mostrare tutte'),
  statusFilters: z.array(z.enum(['active', 'low_stock', 'out_of_stock'])).optional(),
  visibleColumns: z.array(z.enum(PRODUCT_COLUMNS)).min(1).optional(),
  sort: z.object({ field: z.enum(SORT_FIELDS), direction: z.enum(['asc', 'desc']) }).optional(),
})

export const removeWidgetInputSchema = z.object({ target: z.string().describe('Titolo o tipo del widget') })
export const showTableControlsInputSchema = z.object({ title: z.string().optional() })

// Tipi legacy mantenuti per i componenti secondari presenti nel repository.
export const tableInputSchema = z.object({ dataset: z.enum(['products', 'orders', 'performers']), title: z.string().optional() })
export const progressKpiInputSchema = z.object({ title: z.string(), value: z.number(), target: z.number().optional(), color: z.string().optional() })
export const activityListInputSchema = z.object({ title: z.string(), items: z.array(z.object({ label: z.string(), detail: z.string().optional(), status: z.enum(['done', 'active', 'pending']).optional() })) })
export const arrangeLayoutInputSchema = z.object({ layout: z.enum(['grid', 'list']) })

export interface BaseSpec<TKind extends string, TConfig> { id: string; kind: TKind; config: TConfig }
export type ChartSpec = BaseSpec<'chart', z.infer<typeof chartInputSchema>>
export type MetricSpec = BaseSpec<'metric', z.infer<typeof metricInputSchema>>
export type InsightSpec = BaseSpec<'insight', z.infer<typeof insightInputSchema>>
export type TableSpec = BaseSpec<'table', z.infer<typeof tableInputSchema>>
export type ProgressSpec = BaseSpec<'progress', z.infer<typeof progressKpiInputSchema>>
export type ActivitySpec = BaseSpec<'activity', z.infer<typeof activityListInputSchema>>
export type WidgetSpec = ChartSpec | MetricSpec | InsightSpec | TableSpec | ProgressSpec | ActivitySpec
export type WidgetKind = WidgetSpec['kind']
export type CanvasLayout = 'grid' | 'list'

export const TOOL_TO_KIND = { addChart: 'chart', addMetric: 'metric', addInsight: 'insight' } as const
export type AddToolName = keyof typeof TOOL_TO_KIND

export function specFromTool(toolName: string, input: unknown, id: string): WidgetSpec | null {
  if (!(toolName in TOOL_TO_KIND)) return null
  return { id, kind: TOOL_TO_KIND[toolName as AddToolName], config: input } as WidgetSpec
}

export function widgetTitle(spec: WidgetSpec): string {
  switch (spec.kind) {
    case 'chart': case 'progress': case 'activity': case 'insight': return spec.config.title
    case 'metric': return spec.config.title ?? spec.config.metric
    case 'table': return spec.config.title ?? spec.config.dataset
  }
}
