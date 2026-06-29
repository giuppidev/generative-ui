import type { ProductTableState } from './catalog-state'
import { INITIAL_TABLE_STATE } from './catalog-state'
import { specFromTool, widgetTitle, type WidgetSpec } from './widget-spec'

export interface StudioState {
  table: ProductTableState
  widgets: Array<WidgetSpec>
  appliedToolCallIds: Set<string>
}

export type StudioAction =
  | { type: 'patch-table'; patch: Partial<ProductTableState> }
  | { type: 'apply-tool'; id: string; name: string; input: unknown }

export const INITIAL_STUDIO_STATE: StudioState = {
  table: INITIAL_TABLE_STATE,
  widgets: [],
  appliedToolCallIds: new Set(),
}

export function studioReducer(state: StudioState, action: StudioAction): StudioState {
  if (action.type === 'patch-table') return { ...state, table: { ...state.table, ...action.patch } }
  if (state.appliedToolCallIds.has(action.id)) return state

  const appliedToolCallIds = new Set(state.appliedToolCallIds).add(action.id)
  const input = (action.input ?? {}) as Record<string, unknown>
  if (action.name === 'updateTableView') {
    return { ...state, appliedToolCallIds, table: { ...state.table, ...input } }
  }
  if (action.name === 'removeWidget') {
    const target = String(input.target ?? '').toLowerCase()
    return {
      ...state,
      appliedToolCallIds,
      widgets: state.widgets.filter((widget) => !widgetTitle(widget).toLowerCase().includes(target) && !widget.kind.includes(target)),
    }
  }
  const widget = specFromTool(action.name, action.input, action.id)
  if (!widget) return { ...state, appliedToolCallIds }
  return { ...state, appliedToolCallIds, widgets: [...state.widgets, widget] }
}
