import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type Variant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'outline'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant
  dot?: boolean
}

const variants: Record<Variant, string> = {
  default:
    'bg-gradient-to-b from-brand-500/30 to-brand-500/10 text-brand-100 ring-1 ring-inset ring-brand-500/45 shadow-[0_0_14px_-4px_rgb(17_188_131/0.5)]',
  success:
    'bg-emerald-500/15 text-emerald-200 ring-1 ring-inset ring-emerald-500/40 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]',
  warning: 'bg-amber-500/15 text-amber-200 ring-1 ring-inset ring-amber-500/40 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]',
  danger: 'bg-red-500/15 text-red-200 ring-1 ring-inset ring-red-500/40 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]',
  info: 'bg-sky-500/15 text-sky-200 ring-1 ring-inset ring-sky-500/40 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]',
  neutral: 'bg-surface-700 text-zinc-300 ring-1 ring-inset ring-line-strong shadow-[inset_0_1px_0_0_rgb(255_255_255/0.05)]',
  outline: 'border border-line-strong text-zinc-300',
}

const dots: Record<Variant, string> = {
  default: 'bg-gradient-to-br from-brand-300 to-volt-400',
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  danger: 'bg-red-400',
  info: 'bg-sky-400',
  neutral: 'bg-zinc-400',
  outline: 'bg-zinc-400',
}

export function Badge({ className, variant = 'default', dot, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
        variants[variant],
        className,
      )}
      {...props}
    >
      {dot && (
        <span className={cn('size-1.5 rounded-full', dots[variant])} aria-hidden />
      )}
      {children}
    </span>
  )
}

Badge.displayName = 'Badge'