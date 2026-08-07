import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  separator?: ReactNode
}

export function Breadcrumb({ items, separator }: BreadcrumbProps) {
  const Separator = separator ?? <ChevronRight size={14} className="text-zinc-600" />

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
      <ol className="flex items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          const Component = item.to && !isLast ? Link : 'span'

          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && <li className="text-zinc-600">{Separator}</li>}
              <li>
                <Component
                  to={item.to ?? ''}
                  aria-current={isLast ? 'page' : undefined}
                  className={cnLink(isLast)}
                >
                  {item.label}
                </Component>
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

function cnLink(isLast: boolean) {
  return isLast
    ? 'font-medium text-zinc-100'
    : 'text-zinc-400 transition-colors hover:text-brand-300'
}

Breadcrumb.displayName = 'Breadcrumb'