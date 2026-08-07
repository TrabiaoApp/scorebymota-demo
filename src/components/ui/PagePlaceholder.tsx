import type { LucideIcon } from 'lucide-react'
import { Construction } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'
import { cn } from '@/utils/cn'

export interface PagePlaceholderProps {
  title: string
  subtitle: string
  icon?: LucideIcon
}

export function PagePlaceholder({ title, subtitle, icon: Icon }: PagePlaceholderProps) {
  return (
    <div>
      <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: title }]} />
      <PageHeader title={title} subtitle={subtitle} className="mt-4" />

      <Card>
        <CardContent
          className={cn(
            'flex min-h-72 flex-col items-center justify-center gap-4 text-center',
            'border border-dashed border-line-strong bg-transparent',
          )}
        >
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-surface-800 text-zinc-400 ring-1 ring-inset ring-line">
            {Icon ? <Icon size={26} /> : <Construction size={26} />}
          </span>
          <div>
            <p className="font-display text-base font-semibold text-white">Próximamente</p>
            <p className="mt-1 max-w-sm text-sm text-zinc-500">
              Esta sección está en construcción. La arquitectura visual ya está lista para
              desarrollarla en la siguiente fase.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

PagePlaceholder.displayName = 'PagePlaceholder'