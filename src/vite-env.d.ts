/// <reference types="vite/client" />

declare module 'virtual:content/events' {
  const events: import('./content-types').EventSummary[]
  export default events
  export const builtAt: number
}

declare module 'virtual:content/news' {
  const news: import('./content-types').NewsSummary[]
  export default news
  export const builtAt: number
}
