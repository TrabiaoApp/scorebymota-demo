import { Link } from 'react-router-dom'
import { Activity, CalendarDays, Flame, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { TeamCrest } from '@/components/ui/TeamCrest'
import { DonutChart } from '@/components/charts/DonutChart'
import { season, user } from '@/data/dashboard'

const chips = [
  { label: 'Semana 12/16', icon: CalendarDays },
  { label: '32 equipos', icon: Sparkles },
  { label: '3 divisiones', icon: Flame },
]

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand-900/45 via-surface-900 to-surface-900 p-6 sm:p-8">
      {/* Decoración de fondo */}
      <div className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-volt-500/10 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-sport-stripes opacity-70 lg:block" />
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
        {/* Bienvenida */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 ring-1 ring-inset ring-brand-500/20">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-400" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-300">
              {season.name} · en plena acción
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ¡Hola de nuevo, {user.firstName}!
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
            La <span className="font-semibold text-zinc-200">{season.name}</span> está en su
            punto más emocionante. Los playoffs se acercan y cada partido define a los
            protagonistas.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 rounded-lg bg-surface-800 px-2.5 py-1.5 text-xs font-medium text-zinc-300 ring-1 ring-inset ring-line"
              >
                <chip.icon size={13} className="text-brand-400" />
                {chip.label}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/partidos">
              <Button>
                <CalendarDays size={16} /> Ver calendario
              </Button>
            </Link>
            <Link to="/en-vivo">
              <Button variant="outline">
                <Activity size={16} /> Ir a en vivo
              </Button>
            </Link>
          </div>
        </div>

        {/* Avance y campeón */}
        <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-line bg-surface-900/60 p-6 sm:flex-row">
          <DonutChart value={season.progress} size={132} stroke={13}>
            <span className="font-display text-2xl font-bold text-white">
              {season.progress}%
            </span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-500">
              avance
            </span>
          </DonutChart>

          <div className="text-center sm:text-left">
            <p className="text-xs uppercase tracking-wider text-zinc-500">Semana {season.week} de {season.totalWeeks}</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">
              {season.phase}
            </p>
            <div className="mt-3 flex items-center justify-center gap-2 sm:justify-start">
              <TeamCrest
                short={season.champion.short}
                gradient={season.champion.gradient}
                size="sm"
              />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                  Campeón defensor
                </p>
                <p className="text-sm font-medium text-zinc-200">{season.champion.name}</p>
              </div>
            </div>
            <Badge variant="success" dot className="mt-3">
              Fase regular activa
            </Badge>
          </div>
        </div>
      </div>
    </section>
  )
}

HeroBanner.displayName = 'HeroBanner'