import { cn } from '@/utils/cn'

export interface MiniBarsProps {
  data: number[]
  labels?: string[]
  height?: number
  className?: string
}

/** Barras verticales decorativas con gradiente. */
export function MiniBars({ data, labels, height = 96, className }: MiniBarsProps) {
  const max = Math.max(...data) || 1

  return (
    <div className={cn('flex items-stretch gap-1.5', className)} style={{ height }} aria-hidden>
      {data.map((value, index) => (
        <div key={index} className="flex h-full flex-1 flex-col justify-end gap-1.5">
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-brand-600/40 to-brand-400"
            style={{ height: `${Math.max(8, (value / max) * 100)}%` }}
          />
          {labels && (
            <span className="text-center text-[10px] font-medium text-zinc-500">
              {labels[index]}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

MiniBars.displayName = 'MiniBars'