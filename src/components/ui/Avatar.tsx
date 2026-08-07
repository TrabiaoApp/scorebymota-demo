import { cn } from '@/utils/cn'
import type { ComponentSize } from '@/types/navigation'

export interface AvatarProps {
  name: string
  src?: string
  size?: ComponentSize
  className?: string
}

const sizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
}

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-brand-500/30 to-surface-700 font-display font-semibold text-brand-200 ring-1 ring-brand-500/30',
        sizes[size],
        className,
      )}
    >
      {src ? <img src={src} alt={name} className="size-full object-cover" /> : initials(name)}
    </span>
  )
}

Avatar.displayName = 'Avatar'