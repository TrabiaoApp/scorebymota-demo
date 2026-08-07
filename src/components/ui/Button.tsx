import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { ComponentSize } from '@/types/navigation'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: ComponentSize
  loading?: boolean
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-b from-brand-400 to-brand-600 text-surface-950 font-semibold shadow-glow hover:from-brand-300 hover:to-brand-500 active:from-brand-500 active:to-brand-700',
  secondary:
    'bg-surface-700 text-zinc-100 hover:bg-surface-600 border border-line shadow-[0_1px_0_0_rgb(255_255_255/0.05)_inset]',
  outline:
    'border border-line-strong bg-surface-900/40 text-zinc-200 backdrop-blur-sm hover:border-brand-500/60 hover:text-brand-200 hover:shadow-[0_0_20px_-6px_rgb(17_188_131/0.4)]',
  ghost: 'bg-transparent text-zinc-300 hover:bg-surface-800 hover:text-white',
  danger: 'bg-gradient-to-b from-red-500 to-red-600 text-white shadow-[0_10px_30px_-10px_rgb(239_68_68/0.55)] hover:from-red-400 hover:to-red-500',
}

const sizes: Record<ComponentSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-11 px-5 text-sm gap-2 rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'btn-shine inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 active:scale-[0.98]',
        'disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  ),
)
Button.displayName = 'Button'