import { Activity, BarChart3, Users, Zap } from 'lucide-react'
import { HeroBanner } from '@/components/dashboard/HeroBanner'
import { SeasonOverview } from '@/components/dashboard/SeasonOverview'
import { NextMatchCard } from '@/components/dashboard/NextMatchCard'
import { LeadingTeamCard } from '@/components/dashboard/LeadingTeamCard'
import { FeaturedPlayerCard } from '@/components/dashboard/FeaturedPlayerCard'
import { BattingLeadersCard } from '@/components/dashboard/BattingLeadersCard'
import { PitchingLeadersCard } from '@/components/dashboard/PitchingLeadersCard'
import { RecentResultsCard } from '@/components/dashboard/RecentResultsCard'
import { StandingsCard } from '@/components/dashboard/StandingsCard'
import { NewsCard } from '@/components/dashboard/NewsCard'
import { QuickActions } from '@/components/dashboard/QuickActions'
import { StatCard } from '@/components/ui/StatCard'
import { stats } from '@/data/dashboard'

const statIcons = [Zap, Activity, BarChart3, Users]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <HeroBanner />

      {/* Métricas */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            delta={stat.delta}
            trend={stat.trend}
            icon={statIcons[index] ?? Zap}
            spark={stat.spark}
          />
        ))}
      </div>

      {/* Temporada + próximo partido */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SeasonOverview />
        </div>
        <NextMatchCard />
      </div>

      {/* Destacados */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <LeadingTeamCard />
        <FeaturedPlayerCard />
        <BattingLeadersCard />
      </div>

      {/* Posiciones + pitcheo */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StandingsCard />
        </div>
        <PitchingLeadersCard />
      </div>

      {/* Resultados + noticias */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentResultsCard />
        </div>
        <NewsCard />
      </div>

      <QuickActions />
    </div>
  )
}