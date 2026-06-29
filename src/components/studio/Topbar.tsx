'use client'
import { ChevronRight, Command, Bell } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export function Topbar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border bg-background/70 px-4 backdrop-blur xl:px-6">
      <nav className="flex items-center gap-1.5 text-sm">
        <span className="text-muted-foreground">Workspace</span>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
        <span className="font-medium text-foreground">Catalogo</span>
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:flex"
        >
          <Command className="h-3.5 w-3.5" />
          Comandi rapidi
          <kbd className="rounded border border-border bg-muted px-1 font-mono text-[10px]">⌘K</kbd>
        </button>

        <button
          type="button"
          aria-label="Notifiche"
          className="relative grid h-9 w-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-warning" />
        </button>

        <Avatar className="h-9 w-9 border border-border">
          <AvatarFallback className="bg-primary/15 font-mono text-xs font-medium text-primary">
            GF
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
