import { cn } from '@/utils/cn'

export interface TeamCrestProps {
  short: string
  gradient: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'size-8 text-[10px]',
  md: 'size-11 text-xs',
  lg: 'size-14 text-sm',
}

/** Escudo circular con el código del equipo. */
export function TeamCrest({ short, gradient, size = 'md', className }: TeamCrestProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br font-display font-bold text-white ring-1 ring-white/20',
        gradient,
        sizes[size],
        className,
      )}
    >
      {short}
    </span>
  )
}

TeamCrest.displayName = 'TeamCrest'