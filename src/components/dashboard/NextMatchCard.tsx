import { CalendarClock, Clock, MapPin } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { TeamCrest } from '@/components/ui/TeamCrest'
import { nextMatch } from '@/data/dashboard'

export function NextMatchCard() {
  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-brand-500/15 blur-3xl" />
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>Próximo partido</CardTitle>
          <Badge variant="default">{nextMatch.title}</Badge>
        </div>
      </CardHeader>
      <CardContent className="relative">
        {/* Enfrentamiento */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-1 flex-col items-center gap-2">
            <span className="relative">
              <span className="pointer-events-none absolute -inset-2 rounded-full bg-brand-500/20 blur-lg transition-opacity duration-300" />
              <TeamCrest short={nextMatch.home.short} gradient={nextMatch.home.gradient} size="lg" className="relative ring-2 ring-white/15" />
            </span>
            <p className="w-full truncate text-center text-sm font-semibold text-white">
              {nextMatch.home.name}
            </p>
            <Badge variant="neutral">Local</Badge>
          </div>

          <div className="flex flex-col items-center gap-2 px-2">
            <span className="flex size-11 items-center justify-center rounded-full border border-brand-500/40 bg-surface-900 font-display text-sm font-extrabold tracking-tight text-brand-300 shadow-[0_0_18px_-4px_rgb(17_188_131/0.6)]">
              VS
            </span>
            <span className="rounded-md bg-gradient-to-b from-brand-500/25 to-brand-500/10 px-2.5 py-0.5 text-xs font-bold tabular-nums text-brand-200 ring-1 ring-inset ring-brand-500/30">
              {nextMatch.time}
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center gap-2">
            <span className="relative">
              <span className="pointer-events-none absolute -inset-2 rounded-full bg-brand-500/20 blur-lg transition-opacity duration-300" />
              <TeamCrest short={nextMatch.away.short} gradient={nextMatch.away.gradient} size="lg" className="relative ring-2 ring-white/15" />
            </span>
            <p className="w-full truncate text-center text-sm font-semibold text-white">
              {nextMatch.away.name}
            </p>
            <Badge variant="neutral">Visita</Badge>
          </div>
        </div>

        {/* Detalles */}
        <div className="mt-5 space-y-2 rounded-xl border border-line bg-surface-800/60 p-3.5">
          <div className="flex items-center gap-2.5 text-sm text-zinc-300">
            <CalendarClock size={16} className="text-brand-400" />
            <span>{nextMatch.date}</span>
            <span className="text-zinc-600">·</span>
            <Clock size={16} className="text-brand-400" />
            <span>{nextMatch.time}</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-zinc-400">
            <MapPin size={16} className="text-brand-400" />
            <span className="truncate">{nextMatch.venue}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-volt-500/10 px-3 py-1 text-xs font-semibold text-volt-400 ring-1 ring-inset ring-volt-500/30 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-volt-400" />
            </span>
            {nextMatch.countdown}
          </span>
          <Button variant="outline" size="sm">
            Ver detalle
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

NextMatchCard.displayName = 'NextMatchCard'