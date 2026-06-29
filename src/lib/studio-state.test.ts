import { describe, expect, it } from 'vitest'
import { INITIAL_STUDIO_STATE, studioReducer } from './studio-state'

describe('studio reducer', () => {
  it('applica patch locali alla tabella', () => {
    const next = studioReducer(INITIAL_STUDIO_STATE, { type: 'patch-table', patch: { visibleColumns: ['name', 'sales'] } })
    expect(next.table.visibleColumns).toEqual(['name', 'sales'])
  })

  it('applica una tool-call una sola volta', () => {
    const action = { type: 'apply-tool' as const, id: 'call-1', name: 'addMetric', input: { metric: 'total_sales' } }
    const once = studioReducer(INITIAL_STUDIO_STATE, action)
    const twice = studioReducer(once, action)
    expect(twice.widgets).toHaveLength(1)
    expect(twice).toBe(once)
  })

  it('non tratta i controlli chat-only come widget pagina', () => {
    const next = studioReducer(INITIAL_STUDIO_STATE, { type: 'apply-tool', id: 'call-2', name: 'showTableControls', input: {} })
    expect(next.widgets).toEqual([])
  })

  it('non permette a removeWidget di rimuovere la tabella persistente', () => {
    const next = studioReducer(INITIAL_STUDIO_STATE, { type: 'apply-tool', id: 'call-3', name: 'removeWidget', input: { target: 'tabella' } })
    expect(next.widgets).toEqual([])
    expect(next.table).toEqual(INITIAL_STUDIO_STATE.table)
  })
})
