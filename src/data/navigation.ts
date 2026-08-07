import {
  Activity,
  BarChart3,
  CalendarDays,
  Flag,
  LayoutDashboard,
  Settings,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react'
import type { NavGroup } from '@/types/navigation'

export const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Principal',
    items: [
      { label: 'Dashboard', to: '/', icon: LayoutDashboard },
      { label: 'Partidos', to: '/partidos', icon: CalendarDays },
      { label: 'En vivo', to: '/en-vivo', icon: Activity, badge: 'LIVE' },
    ],
  },
  {
    title: 'Gestión',
    items: [
      { label: 'Equipos', to: '/equipos', icon: Trophy },
      { label: 'Jugadores', to: '/jugadores', icon: Users },
      { label: 'Ligas', to: '/ligas', icon: Flag },
    ],
  },
  {
    title: 'Datos',
    items: [
      { label: 'Estadísticas', to: '/estadisticas', icon: BarChart3 },
      { label: 'Ranking', to: '/ranking', icon: TrendingUp },
    ],
  },
  {
    title: 'Sistema',
    items: [{ label: 'Configuración', to: '/configuracion', icon: Settings }],
  },
]

export const APP_BRAND = {
  name: 'ScoreByMota',
}
