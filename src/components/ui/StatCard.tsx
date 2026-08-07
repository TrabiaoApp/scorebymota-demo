import type { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Card } from '@/components/ui/Card'
import { Sparkline } from '@/components/charts/Sparkline'

export interface StatCardProps {
  title: string
  value: string
  delta?: string
  trend?: 'up' | 'down'
  icon: LucideIcon
  spark?: number[]
}

export function StatCard({ title, value, delta, trend = 'up', icon: Icon, spark }: StatCardProps) {
  return (
    <Card className="group relative overflow-hidden p-5 transition-colors hover:border-brand-500/30">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[13px] font-medium uppercase tracking-wide text-zinc-400">{title}</p>
          <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgb(255_255_255/0.08)]">
            {value}
          </p>
          {delta && (
            <p
              className={cn(
                'mt-2.5 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset',
                trend === 'up'
                  ? 'bg-brand-500/10 text-brand-300 ring-brand-500/30'
                  : 'bg-red-500/10 text-red-300 ring-red-500/30',
              )}
            >
              {trend === 'up' ? '▲' : '▼'} {delta}
            </p>
          )}
        </div>
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/30 to-brand-400/5 text-brand-300 shadow-glow ring-1 ring-inset ring-brand-500/25 transition-all duration-300 group-hover:scale-110 group-hover:text-brand-200 group-hover:ring-brand-500/50">
          <Icon size={20} />
        </span>
      </div>
      {spark && spark.length > 1 && (
        <div className="mt-3 flex justify-end opacity-80 transition-opacity duration-300 group-hover:opacity-100">
          <Sparkline data={spark} width={120} height={36} />
        </div>
      )}
    </Card>
  )
}

StatCard.displayName = 'StatCard'