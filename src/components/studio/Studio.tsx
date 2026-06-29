'use client'
import { useEffect, useMemo, useReducer } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport, type UIMessage } from 'ai'
import { createProductViewContext, selectProducts, type ProductTableState } from '@/lib/catalog-state'
import { INITIAL_STUDIO_STATE, studioReducer } from '@/lib/studio-state'
import { Canvas } from './Canvas'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { ChatPanel } from '../chat/ChatPanel'

interface ToolPart { type: string; state?: string; toolCallId?: string; input?: unknown }
function readyToolParts(messages: Array<UIMessage>): Array<ToolPart> {
  return messages.flatMap((message) => message.parts.filter((part) => part.type.startsWith('tool-') && (part as ToolPart).state === 'output-available') as Array<ToolPart>)
}

export function Studio() {
  const [state, dispatch] = useReducer(studioReducer, INITIAL_STUDIO_STATE)
  const { messages, sendMessage, status, error } = useChat({ transport: new DefaultChatTransport({ api: '/api/chat' }) })
  const products = useMemo(() => selectProducts(state.table), [state.table])

  useEffect(() => {
    for (const part of readyToolParts(messages)) {
      const name = part.type.replace('tool-', '')
      if (name === 'showTableControls') continue
      dispatch({ type: 'apply-tool', id: part.toolCallId ?? `${name}-${JSON.stringify(part.input)}`, name, input: part.input })
    }
  }, [messages])

  const changeTable = (patch: Partial<ProductTableState>) => dispatch({ type: 'patch-table', patch })
  return <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
    <Sidebar/>
    <div className="flex min-w-0 flex-1 flex-col">
      <Topbar/>
      <div className="min-w-0 flex-1 overflow-y-auto"><Canvas table={state.table} products={products} widgets={state.widgets} onTableChange={changeTable}/></div>
    </div>
    <ChatPanel messages={messages} status={status} error={error} table={state.table} onTableChange={changeTable} sendMessage={(message) => sendMessage(message, { body: { viewContext: createProductViewContext(state.table) } })}/>
  </div>
}
