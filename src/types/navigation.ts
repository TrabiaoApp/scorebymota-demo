import type { LucideIcon } from 'lucide-react'

/** Elemento de navegación del sidebar. */
export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  badge?: string
}

/** Grupo de navegación del sidebar. */
export interface NavGroup {
  title: string
  items: NavItem[]
}

export type IconSize = 'xs' | 'sm' | 'md' | 'lg'
export type ComponentSize = 'sm' | 'md' | 'lg'
