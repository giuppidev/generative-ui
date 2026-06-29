import { z } from 'zod'
import { MOCK_PRODUCTS_DATA, type Product } from './mock-data'

export const PRODUCT_COLUMNS = ['name', 'category', 'price', 'stock', 'status', 'sales', 'revenue'] as const
export type ProductColumn = (typeof PRODUCT_COLUMNS)[number]
export const SORT_FIELDS = ['name', 'category', 'price', 'stock', 'status', 'sales', 'revenue'] as const
export type SortField = (typeof SORT_FIELDS)[number]

export interface ProductTableState {
  query: string
  categoryFilters: Array<string>
  statusFilters: Array<string>
  visibleColumns: Array<ProductColumn>
  sort: { field: SortField; direction: 'asc' | 'desc' }
}

export const INITIAL_TABLE_STATE: ProductTableState = {
  query: '',
  categoryFilters: [],
  statusFilters: [],
  visibleColumns: [...PRODUCT_COLUMNS],
  sort: { field: 'sales', direction: 'desc' },
}

export const productViewContextSchema = z.object({
  table: z.object({
    query: z.string(),
    categoryFilters: z.array(z.string()),
    statusFilters: z.array(z.string()),
    visibleColumns: z.array(z.enum(PRODUCT_COLUMNS)),
    sort: z.object({ field: z.enum(SORT_FIELDS), direction: z.enum(['asc', 'desc']) }),
  }),
  summary: z.object({
    resultCount: z.number(),
    totalSales: z.number(),
    totalRevenue: z.number(),
    inventoryValue: z.number(),
    lowStockCount: z.number(),
    outOfStockCount: z.number(),
  }),
})
export type ProductViewContext = z.infer<typeof productViewContextSchema>

export function productRevenue(product: Product) {
  return product.price * product.sales
}

export function selectProducts(state: ProductTableState): Array<Product> {
  const query = state.query.trim().toLowerCase()
  return MOCK_PRODUCTS_DATA.filter((product) => {
    if (query && !`${product.name} ${product.category} ${product.status}`.toLowerCase().includes(query)) return false
    if (state.categoryFilters.length && !state.categoryFilters.includes(product.category)) return false
    if (state.statusFilters.length && !state.statusFilters.includes(product.status)) return false
    return true
  }).sort((a, b) => {
    const field = state.sort.field
    const av = field === 'revenue' ? productRevenue(a) : a[field as keyof Product]
    const bv = field === 'revenue' ? productRevenue(b) : b[field as keyof Product]
    const result = typeof av === 'number' && typeof bv === 'number'
      ? av - bv
      : String(av).localeCompare(String(bv), 'it')
    return state.sort.direction === 'asc' ? result : -result
  })
}

export function summarizeProducts(products: Array<Product>): ProductViewContext['summary'] {
  return {
    resultCount: products.length,
    totalSales: products.reduce((sum, p) => sum + p.sales, 0),
    totalRevenue: products.reduce((sum, p) => sum + productRevenue(p), 0),
    inventoryValue: products.reduce((sum, p) => sum + p.price * p.stock, 0),
    lowStockCount: products.filter((p) => p.status === 'low_stock').length,
    outOfStockCount: products.filter((p) => p.status === 'out_of_stock').length,
  }
}

export function createProductViewContext(table: ProductTableState): ProductViewContext {
  return { table, summary: summarizeProducts(selectProducts(table)) }
}
