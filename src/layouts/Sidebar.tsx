import { NavLink } from 'react-router-dom'
import { ChevronsLeft, ChevronsRight, Zap, LogOut } from 'lucide-react'
import { cn } from '@/utils/cn'
import { APP_BRAND, NAV_GROUPS } from '@/data/navigation'
import { Avatar } from '@/components/ui/Avatar'

export interface SidebarContentProps {
  collapsed?: boolean
  onToggleCollapse?: () => void
  onNavigate?: () => void
}

function SidebarContent({ collapsed = false, onToggleCollapse, onNavigate }: SidebarContentProps) {
  return (
    <nav className="flex h-full flex-col">
      {/* Marca */}
      <div
        className={cn(
          'flex h-16 shrink-0 items-center gap-3 border-b border-line px-4',
          collapsed && 'justify-center px-0',
        )}
      >
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow">
          <Zap size={18} className="text-surface-950" />
        </span>
        {!collapsed && (
          <span className="truncate font-display text-base font-bold tracking-tight text-white">
            {APP_BRAND.name}
          </span>
        )}
      </div>

      {/* Navegación */}
      <div className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                {group.title}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn(
                          'group flex items-center gap-3 rounded-xl text-sm font-medium transition-colors',
                          collapsed ? 'justify-center px-2' : 'px-3',
                          isActive
                            ? 'bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20'
                            : 'text-zinc-400 hover:bg-surface-800 hover:text-zinc-100',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={cn(
                              'inline-flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors',
                              isActive && 'bg-brand-500/15 text-brand-300',
                            )}
                          >
                            <Icon size={18} />
                          </span>
                          {!collapsed && <span className="truncate">{item.label}</span>}
                          {!collapsed && item.badge && (
                            <span className="ml-auto rounded-full bg-red-500/15 px-1.5 py-0.5 text-[10px] font-bold text-red-300">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Usuario y colapso */}
      <div className="shrink-0 border-t border-line p-3">
        <div
          className={cn(
            'flex items-center gap-3 rounded-xl bg-surface-800/70 p-2.5',
            collapsed && 'justify-center',
          )}
        >
          <Avatar name="Mota Admin" size="sm" />
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-100">Mota Admin</p>
              <p className="truncate text-xs text-zinc-500">Administrador</p>
            </div>
          )}
          {!collapsed && (
            <button
              className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-surface-800 hover:text-white"
              aria-label="Cerrar sesión"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>

        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className={cn(
              'mt-2 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-zinc-500 transition-colors hover:bg-surface-800 hover:text-zinc-200',
              collapsed && 'hover:bg-transparent',
            )}
          >
            {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
            {!collapsed && 'Colapsar'}
          </button>
        )}
      </div>
    </nav>
  )
}

export interface SidebarProps {
  collapsed: boolean
  mobileOpen: boolean
  onToggleCollapse: () => void
  onNavigate: () => void
}

export function Sidebar({ collapsed, mobileOpen, onToggleCollapse, onNavigate }: SidebarProps) {
  return (
    <>
      {/* Escritorio */}
      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 bg-surface-900/85 backdrop-blur-xl lg:block',
          'transition-[width] duration-300 border-r border-line',
          collapsed ? 'w-[76px]' : 'w-[272px]',
        )}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
          onNavigate={onNavigate}
        />
      </aside>

      {/* Móvil: off-canvas */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-[280px] border-r border-line bg-surface-900 shadow-panel transition-transform duration-300 lg:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <SidebarContent onNavigate={onNavigate} />
      </aside>
    </>
  )
}

Sidebar.displayName = 'Sidebar'