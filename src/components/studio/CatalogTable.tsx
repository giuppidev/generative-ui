'use client'

import { Search, SlidersHorizontal, Columns3, ArrowUpDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MOCK_PRODUCTS_DATA, type Product } from '@/lib/mock-data'
import { PRODUCT_COLUMNS, productRevenue, type ProductColumn, type ProductTableState, type SortField } from '@/lib/catalog-state'

export const COLUMN_LABELS: Record<ProductColumn, string> = { name: 'Prodotto', category: 'Categoria', price: 'Prezzo', stock: 'Stock', status: 'Stato', sales: 'Vendite', revenue: 'Revenue' }
export const STATUS_LABELS: Record<string, string> = { active: 'Attivo', low_stock: 'Scorte basse', out_of_stock: 'Esaurito' }
export const CATEGORIES = [...new Set(MOCK_PRODUCTS_DATA.map((p) => p.category))].sort()
export const STATUSES = ['active', 'low_stock', 'out_of_stock']

interface Props { state: ProductTableState; products: Array<Product>; onChange: (patch: Partial<ProductTableState>) => void }

export function CatalogTable({ state, products, onChange }: Props) {
  const visible = new Set(state.visibleColumns)
  const toggle = (key: 'categoryFilters' | 'statusFilters', value: string) => {
    const current = state[key]
    onChange({ [key]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value] })
  }
  const toggleColumn = (column: ProductColumn) => {
    const next = visible.has(column) ? state.visibleColumns.filter((item) => item !== column) : [...state.visibleColumns, column]
    if (next.length) onChange({ visibleColumns: PRODUCT_COLUMNS.filter((item) => next.includes(item)) })
  }

  return <Card className="col-span-full overflow-hidden">
    <CardHeader className="gap-4 pb-4">
      <div className="flex items-center justify-between gap-4">
        <div><CardTitle>Catalogo prodotti</CardTitle><p className="mt-1 text-sm text-muted-foreground">{products.length} di {MOCK_PRODUCTS_DATA.length} prodotti</p></div>
        <div className="flex flex-wrap justify-end gap-2">
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="sm"><SlidersHorizontal /> Filtri {(state.categoryFilters.length + state.statusFilters.length) > 0 && <Badge className="ml-1">{state.categoryFilters.length + state.statusFilters.length}</Badge>}</Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-52"><DropdownMenuLabel>Categorie</DropdownMenuLabel>{CATEGORIES.map((item) => <DropdownMenuCheckboxItem key={item} checked={state.categoryFilters.includes(item)} onCheckedChange={() => toggle('categoryFilters', item)} onSelect={(e) => e.preventDefault()}>{item}</DropdownMenuCheckboxItem>)}<DropdownMenuSeparator/><DropdownMenuLabel>Stato</DropdownMenuLabel>{STATUSES.map((item) => <DropdownMenuCheckboxItem key={item} checked={state.statusFilters.includes(item)} onCheckedChange={() => toggle('statusFilters', item)} onSelect={(e) => e.preventDefault()}>{STATUS_LABELS[item]}</DropdownMenuCheckboxItem>)}</DropdownMenuContent></DropdownMenu>
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="sm"><Columns3 /> Colonne</Button></DropdownMenuTrigger><DropdownMenuContent align="end">{PRODUCT_COLUMNS.map((column) => <DropdownMenuCheckboxItem key={column} checked={visible.has(column)} onCheckedChange={() => toggleColumn(column)} onSelect={(e) => e.preventDefault()}>{COLUMN_LABELS[column]}</DropdownMenuCheckboxItem>)}</DropdownMenuContent></DropdownMenu>
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="sm"><ArrowUpDown /> {COLUMN_LABELS[state.sort.field]}</Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuLabel>Ordina per</DropdownMenuLabel><DropdownMenuRadioGroup value={state.sort.field} onValueChange={(field) => onChange({ sort: { ...state.sort, field: field as SortField } })}>{PRODUCT_COLUMNS.map((column) => <DropdownMenuRadioItem key={column} value={column}>{COLUMN_LABELS[column]}</DropdownMenuRadioItem>)}</DropdownMenuRadioGroup><DropdownMenuSeparator/><DropdownMenuRadioGroup value={state.sort.direction} onValueChange={(direction) => onChange({ sort: { ...state.sort, direction: direction as 'asc' | 'desc' } })}><DropdownMenuRadioItem value="asc">Crescente</DropdownMenuRadioItem><DropdownMenuRadioItem value="desc">Decrescente</DropdownMenuRadioItem></DropdownMenuRadioGroup></DropdownMenuContent></DropdownMenu>
        </div>
      </div>
      <div className="relative max-w-md"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"/><Input value={state.query} onChange={(e) => onChange({ query: e.target.value })} placeholder="Cerca prodotti, categorie o stato…" className="pl-9"/></div>
    </CardHeader>
    <CardContent className="overflow-x-auto p-0"><Table><TableHeader><TableRow className="border-border hover:bg-transparent">{state.visibleColumns.map((column) => <TableHead key={column} className={`font-mono text-[10px] uppercase tracking-[0.12em] ${['price','stock','sales','revenue'].includes(column) ? 'text-right' : ''}`}>{COLUMN_LABELS[column]}</TableHead>)}</TableRow></TableHeader><TableBody>{products.map((product) => <TableRow key={product.id}>{state.visibleColumns.map((column) => <ProductCell key={column} product={product} column={column}/>)}</TableRow>)}{products.length === 0 && <TableRow><TableCell colSpan={state.visibleColumns.length} className="h-28 text-center text-muted-foreground">Nessun prodotto corrisponde ai filtri.</TableCell></TableRow>}</TableBody></Table></CardContent>
  </Card>
}

const STATUS_BADGE: Record<string, string> = {
  active: 'border-success/30 bg-success/15 text-success',
  low_stock: 'border-warning/30 bg-warning/15 text-warning',
  out_of_stock: 'border-destructive/30 bg-destructive/15 text-destructive',
}

function ProductCell({ product, column }: { product: Product; column: ProductColumn }) {
  if (column === 'name') return <TableCell className="font-medium text-foreground">{product.name}</TableCell>
  if (column === 'price') return <TableCell className="text-right font-mono tabular">€{product.price.toLocaleString('it-IT')}</TableCell>
  if (column === 'stock' || column === 'sales') return <TableCell className="text-right font-mono tabular text-muted-foreground">{product[column].toLocaleString('it-IT')}</TableCell>
  if (column === 'revenue') return <TableCell className="text-right font-mono tabular font-medium text-success">€{productRevenue(product).toLocaleString('it-IT')}</TableCell>
  if (column === 'status') return <TableCell><Badge variant="outline" className={STATUS_BADGE[product.status]}>{STATUS_LABELS[product.status]}</Badge></TableCell>
  return <TableCell className="text-muted-foreground">{product.category}</TableCell>
}
