import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { TeamCrest } from '@/components/ui/TeamCrest'
import { cn } from '@/utils/cn'
import { recentResults } from '@/data/dashboard'

export function RecentResultsCard() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Últimos resultados</CardTitle>
          <p className="mt-0.5 text-sm text-zinc-500">Jornada reciente</p>
        </div>
        <Button variant="ghost" size="sm">Ver todos</Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentResults.map((game) => {
          const homeWon = game.homeScore > game.awayScore
          return (
            <div
              key={`${game.home.short}-${game.away.short}`}
              className="flex items-center gap-3 rounded-xl border border-line bg-surface-800/40 p-3 transition-colors duration-200 hover:border-brand-500/30 hover:bg-surface-800/70"
            >
              <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                <span
                  className={cn(
                    'hidden truncate text-sm sm:block',
                    homeWon
                      ? 'font-semibold text-white'
                      : 'text-zinc-400',
                  )}
                >
                  {game.home.name}
                </span>
                {homeWon && (
                  <span className="hidden h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand-300 to-volt-400 shadow-[0_0_8px_rgb(17_188_131/0.8)] sm:block" />
                )}
                <TeamCrest
                  short={game.home.short}
                  gradient={game.home.gradient}
                  size="sm"
                  className={cn(homeWon && 'ring-brand-300/60 shadow-[0_0_14px_-4px_rgb(17_188_131/0.7)]')}
                />
              </div>

              <div className="flex shrink-0 flex-col items-center gap-1 px-1">
                <p className="font-display text-xl font-extrabold tracking-tight tabular-nums">
                  <span className={homeWon ? 'text-brand-300 drop-shadow-[0_0_8px_rgb(17_188_131/0.5)]' : 'text-zinc-300'}>
                    {game.homeScore}
                  </span>
                  <span className="mx-1.5 font-semibold text-zinc-600">–</span>
                  <span className={!homeWon ? 'text-brand-300 drop-shadow-[0_0_8px_rgb(17_188_131/0.5)]' : 'text-zinc-300'}>
                    {game.awayScore}
                  </span>
                </p>
                <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">{game.date}</span>
              </div>

              <div className="flex min-w-0 flex-1 items-center gap-2">
                <TeamCrest
                  short={game.away.short}
                  gradient={game.away.gradient}
                  size="sm"
                  className={cn(!homeWon && 'ring-brand-300/60 shadow-[0_0_12px_-4px_rgb(17_188_131/0.7)]')}
                />
                {!homeWon && (
                  <span className="hidden h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand-300 to-volt-400 shadow-[0_0_8px_rgb(17_188_131/0.8)] sm:block" />
                )}
                <span
                  className={cn(
                    'hidden truncate text-sm sm:block',
                    !homeWon ? 'font-semibold text-white' : 'text-zinc-400',
                  )}
                >
                  {game.away.name}
                </span>
              </div>

              <Badge variant="neutral" className="hidden sm:inline-flex">{game.status}</Badge>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

RecentResultsCard.displayName = 'RecentResultsCard'