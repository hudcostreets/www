/**
 * Events and news posts: Markdown files in `content/events/` and `content/news/` (front matter + body), compiled at
 * build time by `scripts/vite-content.ts`. Dates and times are formatted there, in America/New_York, so the
 * prerendered page and the hydrating client always agree.
 */

export interface Place {
  name?: string
  address?: string
  lat?: number
  lng?: number
}

export interface EventMeta {
  slug: string
  /** `/events/<slug>`, as on the Squarespace site. */
  path: string
  title: string
  /** ISO 8601, with the New York offset. */
  start: string
  end: string
  year: number
  /** "Sat, Nov 1" */
  day: string
  /** "Saturday, November 1, 2026" (or a range, for multi-day events) */
  date: string
  /** "1–6 PM"; empty for all-day events. */
  time: string
  location?: Place
  image?: string
  excerpt?: string
  /** For search results and link previews: the excerpt, else the start of the body. */
  description: string
}

export interface NewsMeta {
  slug: string
  /** `/news/<slug>`, as on the Squarespace site. */
  path: string
  title: string
  /** ISO 8601, with the New York offset. */
  date: string
  /** "May 12, 2025" */
  dateLabel: string
  author?: string
  categories?: string[]
  image?: string
  excerpt?: string
  description: string
}

/** What the events index needs, per event (`virtual:content/events`). */
export type EventSummary = Pick<EventMeta, 'slug' | 'path' | 'title' | 'start' | 'year' | 'day' | 'time'> & {
  /** The place's name, else its address. */
  place?: string
}

/** What the news index needs, per post (`virtual:content/news`). */
export type NewsSummary = Pick<NewsMeta, 'slug' | 'path' | 'title' | 'date' | 'dateLabel' | 'categories' | 'excerpt'>

/** What a `content/<collection>/<slug>.md` module exports. */
export interface ContentPage<Meta> {
  meta: Meta
  /** Rendered body. Raw HTML in the Markdown is escaped, never passed through. */
  html: string
}
