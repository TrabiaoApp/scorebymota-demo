import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/utils/cn'
import { season } from '@/data/dashboard'

const phaseSteps = [
  { label: 'Fase regular', active: true, done: true },
  { label: 'Playoffs', active: true, done: false },
  { label: 'Gran final', active: false, done: false },
]

const meta = [
  { label: 'Partidos', value: `${season.games.played}/${season.games.total}` },
  { label: 'Equipos', value: String(season.teams) },
  { label: 'Jornadas', value: `${season.rounds.played}/${season.rounds.total}` },
]

export function SeasonOverview() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Temporada actual</CardTitle>
          <p className="mt-0.5 text-sm text-zinc-500">Avance del calendario oficial</p>
        </div>
        <Badge variant="neutral">{season.name}</Badge>
      </CardHeader>
      <CardContent>
        {/* Barra de progreso */}
        <div className="flex items-end justify-between">
          <p className="text-sm font-medium text-zinc-300">{season.phase}</p>
          <p className="text-xs text-zinc-500">
            Semana {season.week} de {season.totalWeeks}
          </p>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface-700/80">
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-volt-400 shadow-[0_0_18px_rgb(17_188_131/0.55)] transition-all duration-700"
            style={{ width: `${season.progress}%` }}
          >
            <span className="absolute inset-x-0 top-0 h-px bg-white/40" />
          </div>
        </div>

        {/* Métricas */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {meta.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-line bg-surface-800/60 px-3 py-3 text-center"
            >
              <p className="font-display text-lg font-bold text-white">{item.value}</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-zinc-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Línea de fases */}
        <div className="mt-6 flex items-center">
          {phaseSteps.map((step, index) => (
            <div key={step.label} className={cn('flex items-center', index < phaseSteps.length - 1 && 'flex-1')}>
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    'flex size-8 items-center justify-center rounded-full text-[11px] font-bold ring-1 ring-inset',
                    step.done
                      ? 'bg-brand-500/20 text-brand-300 ring-brand-500/40'
                      : step.active
                        ? 'bg-volt-500/15 text-volt-400 ring-volt-500/40'
                        : 'bg-surface-800 text-zinc-500 ring-line-strong',
                  )}
                >
                  {index + 1}
                </span>
                <span
                  className={cn(
                    'mt-2 max-w-20 text-center text-[11px] font-medium',
                    step.done || step.active ? 'text-zinc-200' : 'text-zinc-500',
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < phaseSteps.length - 1 && (
                <div className="mx-2 mb-5 h-0.5 flex-1 rounded-full bg-surface-700">
                  <div
                    className={cn(
                      'h-full rounded-full',
                      phaseSteps[index + 1]?.active ? 'w-1/2 bg-brand-400/50' : 'w-0',
                    )}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

SeasonOverview.displayName = 'SeasonOverview'