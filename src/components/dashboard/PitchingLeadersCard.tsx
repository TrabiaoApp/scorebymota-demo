import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/utils/cn'
import { pitchingLeaders } from '@/data/dashboard'

function eraValue(era: string) {
  return Math.round(parseFloat(era) * 100)
}

export function PitchingLeadersCard() {
  const min = eraValue(pitchingLeaders[pitchingLeaders.length - 1]?.era ?? '3.00')

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Líder de pitcheo</CardTitle>
          <p className="mt-0.5 text-sm text-zinc-500">Menor efectividad</p>
        </div>
        <Badge variant="info">ERA</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        {pitchingLeaders.map((player, index) => {
          const width = Math.max(6, Math.min(100, (min / eraValue(player.era)) * 100))
          const isLeader = index === 0

          return (
            <div
              key={player.name}
              className={cn(
                'rounded-xl border p-3 transition-colors',
                isLeader
                  ? 'border-brand-500/30 bg-brand-500/5'
                  : 'border-line bg-surface-800/40',
              )}
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-bold text-zinc-500">
                  #{index + 1}
                </span>
                <Avatar name={player.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-100">{player.name}</p>
                  <p className="truncate text-xs text-zinc-500">{player.team}</p>
                </div>
                <div className="text-right">
                  <p className={cn('font-display text-lg font-bold', isLeader ? 'text-brand-300' : 'text-white')}>
                    {player.era}
                  </p>
                  <p className="text-[11px] text-zinc-500">SO {player.so} · W {player.w}</p>
                </div>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-700">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-500',
                    isLeader
                      ? 'bg-gradient-to-r from-brand-500 to-volt-400'
                      : 'bg-surface-500',
                  )}
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

PitchingLeadersCard.displayName = 'PitchingLeadersCard'