import { Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/utils/cn'
import { featuredPlayer } from '@/data/dashboard'

const statList: Array<{ key: keyof typeof featuredPlayer.stats; label: string }> = [
  { key: 'avg', label: 'AVG' },
  { key: 'hr', label: 'HR' },
  { key: 'rbi', label: 'RBI' },
  { key: 'ops', label: 'OPS' },
]

export function FeaturedPlayerCard() {
  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-14 -top-14 size-44 rounded-full bg-volt-500/10 blur-3xl" />
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>Jugador destacado</CardTitle>
          <Sparkles size={16} className="text-volt-400" />
        </div>
        <Badge variant="default">{featuredPlayer.highlight}</Badge>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex items-center gap-4">
          {/* Foto/avatar decorativo */}
          <div className="relative shrink-0">
            <span
              className={cn(
                'flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br font-display text-xl font-bold text-white shadow-panel ring-1 ring-white/20',
                featuredPlayer.gradient,
              )}
            >
              {featuredPlayer.photo}
            </span>
            <span className="absolute -bottom-1.5 -right-1.5 inline-flex size-7 items-center justify-center rounded-full bg-surface-900 text-xs font-bold text-volt-400 ring-1 ring-line">
              #{featuredPlayer.number}
            </span>
          </div>

          <div className="min-w-0">
            <p className="truncate font-display text-base font-semibold text-white">
              {featuredPlayer.name}
            </p>
            <p className="text-xs text-zinc-400">"{featuredPlayer.nickname}"</p>
            <p className="mt-1 text-xs text-zinc-500">
              {featuredPlayer.position} · {featuredPlayer.team}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {statList.map((stat) => (
            <div
              key={stat.key}
              className="rounded-xl border border-line bg-surface-800/60 px-2 py-2 text-center"
            >
              <p className="font-display text-base font-bold text-white">
                {featuredPlayer.stats[stat.key]}
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-wider text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

FeaturedPlayerCard.displayName = 'FeaturedPlayerCard'