'use client'
import { PackageSearch, ShoppingCart, CircleDollarSign, Warehouse, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { summarizeProducts } from '@/lib/catalog-state'
import type { Product } from '@/lib/mock-data'
import type { MetricSpec } from '@/lib/widget-spec'

const META = {
  total_sales: { label: 'Vendite totali', icon: ShoppingCart }, total_revenue: { label: 'Revenue', icon: CircleDollarSign },
  inventory_value: { label: 'Valore inventario', icon: Warehouse }, low_stock_count: { label: 'Prodotti critici', icon: AlertTriangle }, result_count: { label: 'Prodotti visibili', icon: PackageSearch },
} as const
export function MetricWidget({ config, products }: { config: MetricSpec['config']; products: Array<Product> }) {
  const summary = summarizeProducts(products); const meta = META[config.metric]; const Icon = meta.icon
  const raw = config.metric === 'total_sales' ? summary.totalSales : config.metric === 'total_revenue' ? summary.totalRevenue : config.metric === 'inventory_value' ? summary.inventoryValue : config.metric === 'low_stock_count' ? summary.lowStockCount + summary.outOfStockCount : summary.resultCount
  const value = ['total_revenue','inventory_value'].includes(config.metric) ? `€${raw.toLocaleString('it-IT')}` : raw.toLocaleString('it-IT')
  return <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">{config.title ?? meta.label}</CardTitle><Icon className="h-4 w-4 text-primary"/></CardHeader><CardContent><div className="font-mono text-3xl font-semibold tracking-tight tabular">{value}</div><p className="mt-1 text-xs text-muted-foreground">Aggiornato sulla vista corrente</p></CardContent></Card>
}
