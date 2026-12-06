import type { ReactNode } from 'react'
import ExpandRows from './ExpandRows'
import css from './FaqList.module.scss'

export interface Faq {
  q: string
  /** One or more `<p>`s. */
  a: ReactNode
}

/** Questions that open (one at a time) to show their answers. */
export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <ExpandRows
      heading="h3"
      headClassName={css.head}
      bodyClassName={css.answer}
      rows={items.map(f => ({ key: f.q, head: <span className={css.q}>{f.q}</span>, body: f.a }))}
    />
  )
}
