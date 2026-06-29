import { describe, expect, it } from 'vitest'
import { INITIAL_TABLE_STATE, createProductViewContext, selectProducts } from './catalog-state'

describe('catalog view', () => {
  it('combina ricerca e filtri multipli', () => {
    const products = selectProducts({ ...INITIAL_TABLE_STATE, query: 'monitor', categoryFilters: ['Electronics'], statusFilters: ['active'] })
    expect(products.map((product) => product.name)).toEqual(['Monitor 27"'])
  })

  it('ordina usando il campo revenue calcolato', () => {
    const products = selectProducts({ ...INITIAL_TABLE_STATE, sort: { field: 'revenue', direction: 'desc' } })
    expect(products[0].price * products[0].sales).toBeGreaterThanOrEqual(products[1].price * products[1].sales)
  })

  it('produce un contesto numerico coerente con la vista', () => {
    const table = { ...INITIAL_TABLE_STATE, statusFilters: ['out_of_stock'] }
    const context = createProductViewContext(table)
    expect(context.summary.resultCount).toBe(selectProducts(table).length)
    expect(context.summary.outOfStockCount).toBe(context.summary.resultCount)
  })
})
