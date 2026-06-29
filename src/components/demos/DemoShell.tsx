import Link from 'next/link'
import { ArrowLeft, Info } from 'lucide-react'

export function DemoShell({ title, eyebrow, description, flow, note, children }: {
  title: string
  eyebrow: string
  description: string
  flow: string
  note: string
  children: React.ReactNode
}) {
  return <main className="min-h-screen bg-background px-4 py-6 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4"/>Tutte le demo</Link>
      <header className="mb-6 grid gap-5 rounded-2xl border bg-card p-6 shadow-sm lg:grid-cols-[1fr_360px]">
        <div><p className="font-mono text-xs uppercase tracking-[.18em] text-primary">{eyebrow}</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1><p className="mt-3 max-w-2xl text-muted-foreground">{description}</p></div>
        <div className="space-y-3 rounded-xl bg-muted p-4 text-sm"><div><span className="font-medium">Flusso</span><p className="mt-1 font-mono text-xs leading-5 text-muted-foreground">{flow}</p></div><div className="flex gap-2 border-t pt-3 text-muted-foreground"><Info className="mt-0.5 h-4 w-4 shrink-0 text-primary"/><p>{note}</p></div></div>
      </header>
      {children}
    </div>
  </main>
}
