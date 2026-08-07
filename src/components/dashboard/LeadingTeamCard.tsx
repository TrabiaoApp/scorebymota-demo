import { Trophy } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { TeamCrest } from '@/components/ui/TeamCrest'
import { DonutChart } from '@/components/charts/DonutChart'
import { leadingTeam } from '@/data/dashboard'

const miniStats = [
  { label: 'HR', value: leadingTeam.stats.hr },
  { label: 'AVG', value: leadingTeam.stats.avg },
  { label: 'ERA', value: leadingTeam.stats.era },
]

export function LeadingTeamCard() {
  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-brand-500/15 blur-3xl" />
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>Equipo líder</CardTitle>
          <Trophy size={16} className="text-volt-400" />
        </div>
        <Badge variant="success" dot>1er lugar</Badge>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex items-center gap-4">
          <DonutChart value={leadingTeam.winRate} size={104} stroke={11}>
            <span className="font-display text-xl font-bold text-white">
              {leadingTeam.record.w}-{leadingTeam.record.l}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500">
              {leadingTeam.pct}
            </span>
          </DonutChart>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <TeamCrest
                short={leadingTeam.short}
                gradient={leadingTeam.gradient}
                size="sm"
              />
              <p className="truncate font-display text-base font-semibold text-white">
                {leadingTeam.name}
              </p>
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">
              Racha: <span className="font-semibold text-brand-300">{leadingTeam.streak}</span>
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {miniStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-line bg-surface-800/60 px-2 py-1.5 text-center"
                >
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                    {stat.label}
                  </p>
                  <p className="font-display text-sm font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

LeadingTeamCard.displayName = 'LeadingTeamCard'