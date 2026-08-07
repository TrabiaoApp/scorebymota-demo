import { Bell, Menu, Search } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'

export interface HeaderProps {
  onOpenMenu: () => void
  onSearch?: (value: string) => void
}

export function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-surface-900/70 px-4 backdrop-blur-xl sm:px-6">
      {/* Botón menú (móvil) */}
      <button
        onClick={onOpenMenu}
        className="rounded-lg p-2 text-zinc-300 transition-colors hover:bg-surface-800 hover:text-white lg:hidden"
        aria-label="Abrir menú"
      >
        <Menu size={20} />
      </button>

      {/* Búsqueda */}
      <div className="relative hidden w-full max-w-xs md:block">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
        />
        <input
          type="search"
          placeholder="Buscar partidos, equipos…"
          className="h-9 w-full rounded-xl border border-line bg-surface-800/70 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-brand-500/60 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Notificaciones */}
        <button
          className="relative rounded-lg p-2 text-zinc-300 transition-colors hover:bg-surface-800 hover:text-white"
          aria-label="Notificaciones"
        >
          <Bell size={20} />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-brand-400 ring-2 ring-surface-900" />
        </button>

        {/* Perfil */}
        <button className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-surface-800">
          <Avatar name="Mota Admin" size="sm" />
          <span className="hidden text-sm font-medium text-zinc-200 sm:block">Mota</span>
        </button>
      </div>
    </header>
  )
}

Header.displayName = 'Header'