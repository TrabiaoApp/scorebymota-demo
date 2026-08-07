import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { news } from '@/data/dashboard'

export function NewsCard() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Noticias</CardTitle>
          <p className="mt-0.5 text-sm text-zinc-500">Lo último del circuito</p>
        </div>
        <Badge variant="info" dot>Nuevo</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {news.map((item) => (
          <article key={item.id} className="group cursor-pointer">
            <div className="flex gap-3">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-800 text-lg ring-1 ring-inset ring-line">
                {item.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant={item.tagTone}>{item.tag}</Badge>
                  <span className="text-[11px] text-zinc-500">{item.date}</span>
                </div>
                <h4 className="mt-1.5 text-sm font-semibold text-zinc-100 transition-colors group-hover:text-brand-300 sm:group-hover:text-white">
                  {item.title}
                </h4>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                  {item.excerpt}
                </p>
              </div>
            </div>
            {item.id !== news[news.length - 1]?.id && (
              <div className="mt-4 border-t border-line" />
            )}
          </article>
        ))}
      </CardContent>
    </Card>
  )
}

NewsCard.displayName = 'NewsCard'