'use client'
import {
  LayoutGrid,
  Boxes,
  ShoppingBag,
  Warehouse,
  Users,
  LineChart,
  Settings,
  LifeBuoy,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface NavItem {
  label: string
  icon: LucideIcon
  active?: boolean
  badge?: string
}

const PRIMARY_NAV: ReadonlyArray<NavItem> = [
  { label: 'Panoramica', icon: LayoutGrid },
  { label: 'Catalogo', icon: Boxes, active: true },
  { label: 'Ordini', icon: ShoppingBag, badge: '12' },
  { label: 'Inventario', icon: Warehouse },
  { label: 'Clienti', icon: Users },
  { label: 'Report', icon: LineChart },
]

const SECONDARY_NAV: ReadonlyArray<NavItem> = [
  { label: 'Impostazioni', icon: Settings },
  { label: 'Supporto', icon: LifeBuoy },
]

function NavIcon({ item }: { item: NavItem }) {
  const Icon = item.icon
  return (
    <button
      type="button"
      title={item.label}
      aria-label={item.label}
      aria-current={item.active ? 'page' : undefined}
      className={`group relative grid h-10 w-10 place-items-center rounded-lg transition-colors ${
        item.active
          ? 'bg-sidebar-accent text-primary'
          : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground'
      }`}
    >
      {item.active && (
        <span className="absolute -left-3 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" />
      )}
      <Icon className="h-[18px] w-[18px]" />
      {item.badge && (
        <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 font-mono text-[9px] font-medium leading-none text-primary-foreground tabular">
          {item.badge}
        </span>
      )}
    </button>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden w-16 shrink-0 flex-col items-center border-r border-sidebar-border bg-sidebar py-4 md:flex">
      {/* Brand */}
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
        <span className="font-mono text-sm font-bold">B</span>
      </div>

      <nav className="mt-6 flex flex-1 flex-col items-center gap-1.5">
        {PRIMARY_NAV.map((item) => (
          <NavIcon key={item.label} item={item} />
        ))}

        <div className="mt-auto flex flex-col items-center gap-1.5">
          {SECONDARY_NAV.map((item) => (
            <NavIcon key={item.label} item={item} />
          ))}
        </div>
      </nav>

      {/* Status */}
      <div className="mt-4" title="Negozio online">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
        </span>
      </div>
    </aside>
  )
}
