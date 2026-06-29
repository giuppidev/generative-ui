import type { UIMessage } from 'ai'
import {
  TOOL_TO_KIND,
  specFromTool,
  widgetTitle,
  type CanvasLayout,
  type WidgetSpec,
} from './widget-spec'

export interface CanvasState {
  widgets: Array<WidgetSpec>
  layout: CanvasLayout
}

const INITIAL: CanvasState = { widgets: [], layout: 'grid' }

// Una tool-part di useChat: `type` è `tool-${nomeTool}`, con input/stato/id.
interface ToolPart {
  type: string
  state?: string
  toolCallId?: string
  input?: unknown
}

function isToolPart(part: { type: string }): part is ToolPart {
  return part.type.startsWith('tool-')
}

// Consideriamo la part "pronta" appena gli argomenti sono completi.
function isReady(state?: string): boolean {
  return state === 'input-available' || state === 'output-available'
}

/**
 * Ricostruisce lo stato del canvas riproducendo, in ordine cronologico, tutte
 * le tool-call presenti nella conversazione. È puro e derivato: nessuno store
 * separato da tenere sincronizzato.
 */
export function deriveCanvas(messages: Array<UIMessage>): CanvasState {
  let widgets: Array<WidgetSpec> = []
  let layout: CanvasLayout = INITIAL.layout

  for (const message of messages) {
    for (const part of message.parts) {
      if (!isToolPart(part) || !isReady(part.state)) continue

      const toolName = part.type.replace('tool-', '')
      const input = part.input as Record<string, unknown> | undefined
      const id = part.toolCallId ?? `${message.id}-${toolName}`

      if (toolName in TOOL_TO_KIND) {
        const spec = specFromTool(toolName, input, id)
        if (!spec) continue
        // Dedup per toolCallId (la stessa part viene riprodotta a ogni render).
        widgets = widgets.filter((w) => w.id !== id)
        widgets.push(spec)
        continue
      }

      if (toolName === 'removeWidget') {
        const target = String(input?.target ?? '').toLowerCase()
        if (!target) continue
        widgets = widgets.filter((w) => {
          const title = widgetTitle(w).toLowerCase()
          return !(title.includes(target) || w.kind.includes(target))
        })
        continue
      }

      if (toolName === 'clearCanvas') {
        widgets = []
        continue
      }

      if (toolName === 'arrangeLayout') {
        const next = input?.layout
        if (next === 'grid' || next === 'list') layout = next
        continue
      }
    }
  }

  return { widgets, layout }
}
