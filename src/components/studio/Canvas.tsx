'use client'
import type { Product } from '@/lib/mock-data'
import type { ProductTableState } from '@/lib/catalog-state'
import type { WidgetSpec } from '@/lib/widget-spec'
import { CatalogTable } from './CatalogTable'
import { WidgetView } from './WidgetView'

interface Props { table: ProductTableState; products: Array<Product>; widgets: Array<WidgetSpec>; onTableChange: (patch: Partial<ProductTableState>) => void }

export function Canvas({ table, products, widgets, onTableChange }: Props) {
  return <main className="space-y-6 p-5 xl:p-8">
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Commerce workspace</p>
      <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground xl:text-3xl">Catalogo intelligente</h1>
      <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">Esplora i dati manualmente o chiedi al Copilot di trasformare la pagina in tempo reale.</p>
    </div>

    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <CatalogTable state={table} products={products} onChange={onTableChange}/>
      {widgets.map((spec) => <WidgetView key={spec.id} spec={spec} products={products}/>) }
    </div>
  </main>
}
