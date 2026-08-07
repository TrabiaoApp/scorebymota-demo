import { Link } from 'react-router-dom'
import { ArrowUpRight, Activity, BarChart3, CalendarDays, Plus, Settings, Users, type LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

interface QuickAction {
  label: string
  description: string
  to: string
  icon: LucideIcon
  tone: string
}

const actions: QuickAction[] = [
  {
    label: 'Registrar partido',
    description: 'Carga un resultado',
    to: '/partidos',
    icon: Plus,
    tone: 'bg-brand-500/15 text-brand-300 ring-brand-500/30',
  },
  {
    label: 'Cargar jugadores',
    description: 'Actualiza plantillas',
    to: '/jugadores',
    icon: Users,
    tone: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  },
  {
    label: 'Ver calendario',
    description: 'Próximas jornadas',
    to: '/partidos',
    icon: CalendarDays,
    tone: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  },
  {
    label: 'Estadísticas',
    description: 'Análisis y reportes',
    to: '/estadisticas',
    icon: BarChart3,
    tone: 'bg-violet-500/15 text-violet-300 ring-violet-500/30',
  },
  {
    label: 'En vivo',
    description: 'Resultados al instante',
    to: '/en-vivo',
    icon: Activity,
    tone: 'bg-red-500/15 text-red-300 ring-red-500/30',
  },
  {
    label: 'Configuración',
    description: 'Ajustes del sistema',
    to: '/configuracion',
    icon: Settings,
    tone: 'bg-surface-600 text-zinc-300 ring-line-strong',
  },
]

export function QuickActions() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Accesos rápidos</h2>
          <p className="text-sm text-zinc-500">Atajos a las acciones más frecuentes</p>
        </div>
        <Link
          to="/configuracion"
          className="text-sm font-medium text-brand-300 transition-colors hover:text-brand-200"
        >
          Ver todo
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Link
              key={action.label}
              to={action.to}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-surface-900/70 p-4 transition-all duration-200 hover:border-brand-500/40 hover:bg-surface-800/60"
            >
              <span
                className={cn(
                  'inline-flex size-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition-transform duration-200 group-hover:scale-105',
                  action.tone,
                )}
              >
                <Icon size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-zinc-100 group-hover:text-white">
                  {action.label}
                </p>
                <p className="truncate text-xs text-zinc-500">{action.description}</p>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-zinc-600 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand-300"
              />
            </Link>
          )
        })}
      </div>
    </section>
  )
}

QuickActions.displayName = 'QuickActions'