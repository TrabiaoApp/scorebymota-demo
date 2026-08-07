import { Trophy } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { TeamCrest } from '@/components/ui/TeamCrest'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from '@/components/ui/Table'
import { cn } from '@/utils/cn'
import { standings } from '@/data/dashboard'

export function StandingsCard() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Tabla de posiciones</CardTitle>
          <p className="mt-0.5 text-sm text-zinc-500">División de élite · {standings.length} primeros</p>
        </div>
        <Button variant="outline" size="sm">Tabla completa</Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell className="w-10">#</TableHeadCell>
              <TableHeadCell>Equipo</TableHeadCell>
              <TableHeadCell className="text-center">V-D</TableHeadCell>
              <TableHeadCell className="text-center">PCT</TableHeadCell>
              <TableHeadCell className="text-center">Racha</TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {standings.map((team) => {
              const isLeader = team.pos === 1
              return (
                <TableRow
                  key={team.short}
                  className={cn(
                    isLeader &&
                      'bg-gradient-to-r from-brand-500/12 via-brand-500/5 to-transparent',
                  )}
                >
                  <TableCell>
                    <span
                      className={cn(
                        'inline-flex size-6 items-center justify-center rounded-full text-xs font-bold',
                        isLeader
                          ? 'bg-gradient-to-br from-volt-500/30 to-volt-400/10 text-volt-300 ring-1 ring-inset ring-volt-500/50 shadow-[0_0_12px_-2px_rgb(190_242_100/0.7)]'
                          : 'text-zinc-400',
                      )}
                    >
                      {team.pos}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <TeamCrest short={team.short} gradient={team.gradient} size="sm" />
                      <span className={cn('font-medium', isLeader ? 'text-white' : 'text-zinc-200')}>
                        {team.name}
                      </span>
                      {isLeader && (
                        <Trophy size={14} className="text-volt-400 drop-shadow-[0_0_8px_rgb(190_242_100/0.8)]" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-center tabular-nums text-zinc-300">
                    {team.w}-{team.l}
                  </TableCell>
                  <TableCell className="text-center tabular-nums font-semibold text-brand-300">
                    {team.pct}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={team.streak.endsWith('V') ? 'success' : 'danger'}>
                      {team.streak}
                    </Badge>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

StandingsCard.displayName = 'StandingsCard'