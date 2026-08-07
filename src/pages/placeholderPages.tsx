import { CalendarDays, Flag, Settings, TrendingUp, Trophy, Users, Activity, BarChart3 } from 'lucide-react'
import { PagePlaceholder } from '@/components/ui/PagePlaceholder'

export function PartidosPage() {
  return (
    <PagePlaceholder title="Partidos" subtitle="Calendario y gestión de encuentros." icon={CalendarDays} />
  )
}

export function EnVivoPage() {
  return (
    <PagePlaceholder title="En vivo" subtitle="Partidos en tiempo real." icon={Activity} />
  )
}

export function EquiposPage() {
  return (
    <PagePlaceholder title="Equipos" subtitle="Registro y administración de equipos." icon={Trophy} />
  )
}

export function JugadoresPage() {
  return (
    <PagePlaceholder title="Jugadores" subtitle="Plantillas y perfiles de jugadores." icon={Users} />
  )
}

export function LigasPage() {
  return (
    <PagePlaceholder title="Ligas" subtitle="Campeonatos y torneos." icon={Flag} />
  )
}

export function EstadisticasPage() {
  return (
    <PagePlaceholder title="Estadísticas" subtitle="Métricas y análisis de rendimiento." icon={BarChart3} />
  )
}

export function RankingPage() {
  return (
    <PagePlaceholder title="Ranking" subtitle="Clasificación general de la temporada." icon={TrendingUp} />
  )
}

export function ConfiguracionPage() {
  return (
    <PagePlaceholder title="Configuración" subtitle="Preferencias y parámetros del sistema." icon={Settings} />
  )
}