'use client'
import { useEffect, useRef, useState } from 'react'
import type { UIMessage } from 'ai'
import { Loader2, Send, Sparkles, SlidersHorizontal, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { ProductTableState, ProductColumn } from '@/lib/catalog-state'
import { PRODUCT_COLUMNS } from '@/lib/catalog-state'
import { CATEGORIES, COLUMN_LABELS, STATUSES, STATUS_LABELS } from '@/components/studio/CatalogTable'

type ChatStatus = 'submitted' | 'streaming' | 'ready' | 'error'
interface Props { messages: Array<UIMessage>; sendMessage: (message: { text: string }) => void; status: ChatStatus; error?: Error; table: ProductTableState; onTableChange: (patch: Partial<ProductTableState>) => void }
const SUGGESTIONS = [
  'Mostra solo Electronics e Audio',
  'Nascondi prezzo, stock e stato',
  'Ordina i prodotti per revenue decrescente',
  'Aggiungi un grafico delle vendite per categoria',
  'Fammi configurare la tabella direttamente qui in chat',
]

export function ChatPanel({ messages, sendMessage, status, error, table, onTableChange }: Props) {
  const [input,setInput] = useState(''); const end = useRef<HTMLDivElement>(null); const loading = status === 'submitted' || status === 'streaming'
  useEffect(() => end.current?.scrollIntoView({behavior:'smooth'}), [messages])
  const submit = (text = input) => { if (!text.trim() || status !== 'ready') return; sendMessage({text}); setInput('') }
  const suggestionStart = Math.min(messages.filter((m) => m.role === 'user').length, SUGGESTIONS.length - 1)
  const suggestions = SUGGESTIONS.slice(suggestionStart, suggestionStart + 2)
  return <aside className="flex h-full w-[400px] shrink-0 flex-col border-l border-border bg-card">
    <header className="copilot-glow border-b border-border p-4">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30"><Sparkles className="h-4 w-4"/></div>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold leading-tight">Commerce Copilot</h2>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success"/>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">online · pronto</p>
          </div>
        </div>
      </div>
    </header>
    <div className="flex-1 space-y-4 overflow-y-auto p-4">
      {messages.length === 0 && <div className="rounded-xl border border-dashed border-border bg-background/40 p-4 text-sm text-muted-foreground"><p className="font-medium text-foreground">La pagina è pronta.</p><p className="mt-1">Chiedimi di filtrare la tabella, cambiare le colonne o creare una visualizzazione.</p></div>}
      {messages.map((message) => <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[92%] space-y-2 rounded-2xl px-3.5 py-2.5 text-sm ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'border border-border bg-muted/70'}`}>{message.parts.map((part,index) => part.type === 'text' ? (part.text ? <p key={index} className="whitespace-pre-wrap leading-relaxed">{part.text}</p> : null) : part.type.startsWith('tool-') ? <ToolView key={index} part={part as ToolPart} table={table} onChange={onTableChange}/> : null)}</div></div>)}
      {loading && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin text-primary"/>Aggiorno la pagina…</div>}
      {error && <Card className="border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">{error.message || 'La richiesta non è riuscita. Lo stato della pagina non è stato modificato.'}</Card>}
      <div ref={end}/>
    </div>
    <div className="space-y-3 border-t border-border bg-background/40 p-4"><div className="flex gap-2 overflow-x-auto pb-1">{suggestions.map((text) => <Button key={text} variant="outline" size="sm" className="h-auto shrink-0 whitespace-normal text-left text-xs" disabled={status !== 'ready'} onClick={() => submit(text)}>{text}</Button>)}</div><form className="flex gap-2" onSubmit={(e) => {e.preventDefault();submit()}}><Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Chiedi una trasformazione…" disabled={status !== 'ready'}/><Button type="submit" size="icon" disabled={status !== 'ready' || !input.trim()}>{loading ? <Loader2 className="h-4 w-4 animate-spin"/> : <Send className="h-4 w-4"/>}</Button></form></div>
  </aside>
}

interface ToolPart { type: string; state?: string; input?: unknown }
function ToolView({ part, table, onChange }: { part: ToolPart; table: ProductTableState; onChange: Props['onTableChange'] }) {
  const name = part.type.replace('tool-',''); const ready = part.state === 'input-available' || part.state === 'output-available'
  if (!ready) return <Badge variant="outline"><Loader2 className="mr-1 h-3 w-3 animate-spin"/> {name}</Badge>
  if (name === 'showTableControls') return <ChatTableControls table={table} onChange={onChange}/>
  const labels: Record<string,string> = { updateTableView:'Vista tabella aggiornata', addChart:'Grafico aggiunto alla pagina', addMetric:'KPI aggiunto alla pagina', addInsight:'Insight aggiunto alla pagina', removeWidget:'Widget rimosso' }
  return <Badge variant="secondary"><Check className="mr-1 h-3 w-3"/>{labels[name] ?? name}</Badge>
}

function ChatTableControls({ table, onChange }: { table: ProductTableState; onChange: Props['onTableChange'] }) {
  const toggle = (key: 'categoryFilters'|'statusFilters', value: string) => { const current=table[key]; onChange({[key]:current.includes(value)?current.filter((v)=>v!==value):[...current,value]}) }
  const toggleColumn = (column: ProductColumn) => { const next=table.visibleColumns.includes(column)?table.visibleColumns.filter((v)=>v!==column):[...table.visibleColumns,column]; if(next.length) onChange({visibleColumns:PRODUCT_COLUMNS.filter((v)=>next.includes(v))}) }
  return <div className="space-y-3 rounded-lg border bg-background p-3 text-foreground"><div className="flex items-center gap-2 font-medium"><SlidersHorizontal className="h-4 w-4"/>Configura la tabella</div><ControlGroup label="Categorie" values={CATEGORIES} selected={table.categoryFilters} labelFor={(v)=>v} onToggle={(v)=>toggle('categoryFilters',v)}/><ControlGroup label="Stato" values={STATUSES} selected={table.statusFilters} labelFor={(v)=>STATUS_LABELS[v]} onToggle={(v)=>toggle('statusFilters',v)}/><ControlGroup label="Colonne" values={[...PRODUCT_COLUMNS]} selected={table.visibleColumns} labelFor={(v)=>COLUMN_LABELS[v as ProductColumn]} onToggle={(v)=>toggleColumn(v as ProductColumn)}/></div>
}
function ControlGroup({label,values,selected,labelFor,onToggle}:{label:string;values:Array<string>;selected:Array<string>;labelFor:(v:string)=>string;onToggle:(v:string)=>void}) { return <div><p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p><div className="flex flex-wrap gap-1">{values.map((value)=><Button key={value} type="button" size="sm" variant={selected.includes(value)?'default':'outline'} className="h-7 px-2 text-[11px]" onClick={()=>onToggle(value)}>{labelFor(value)}</Button>)}</div></div> }
