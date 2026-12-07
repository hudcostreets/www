import { describe, expect, test } from 'vitest'
import { renderMarkdown } from './vite-content.ts'

describe('renderMarkdown', () => {
  test('escapes raw HTML, block and inline', () => {
    expect(renderMarkdown('<script>alert(1)</script>\n\nHi <iframe src="https://evil.example"></iframe> there')).toBe(
      '&lt;script&gt;alert(1)&lt;/script&gt;'
      + '<p>Hi &lt;iframe src=&quot;https://evil.example&quot;&gt;&lt;/iframe&gt; there</p>\n',
    )
  })

  test('drops unsafe link and image URLs, keeping their text', () => {
    expect(renderMarkdown('[click](javascript:alert(1)) and ![pic](data:image/png;base64,AAAA) x')).toBe(
      '<p>click and pic x</p>\n',
    )
  })

  test('opens external links in a new tab, not site links', () => {
    expect(renderMarkdown('[a](https://example.org) [b](/events) [c](https://hudcostreets.org/news)')).toBe(
      '<p><a href="https://example.org" target="_blank" rel="noreferrer">a</a> <a href="/events">b</a> '
      + '<a href="https://hudcostreets.org/news">c</a></p>\n',
    )
  })

  test('a standalone image with a title is a captioned figure', () => {
    expect(renderMarkdown('![Flyer](/images/events/f.webp "Join us")')).toBe(
      '<figure><img src="/images/events/f.webp" alt="Flyer" loading="lazy" /><figcaption>Join us</figcaption></figure>\n',
    )
  })

  test('consecutive images form a gallery', () => {
    expect(renderMarkdown('![](/images/a.webp)\n![](/images/b.webp)')).toBe(
      '<div class="gallery"><figure><img src="/images/a.webp" alt="" loading="lazy" /></figure>'
      + '<figure><img src="/images/b.webp" alt="" loading="lazy" /></figure></div>\n',
    )
  })

  test('a YouTube link written as an image embeds by validated ID', () => {
    expect(renderMarkdown('![Recording](https://www.youtube.com/watch?v=bbHdEkcLew0)')).toBe(
      '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/bbHdEkcLew0" title="Recording" '
      + 'loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>\n',
    )
  })

  test('a malformed video ID is not embedded, and its URL stays inside the attribute', () => {
    expect(renderMarkdown('![x](https://www.youtube.com/watch?v=bad"><script>)')).toBe(
      '<figure><img src="https://www.youtube.com/watch?v=bad&quot;&gt;&lt;script&gt;" alt="x" loading="lazy" /></figure>\n',
    )
  })
})
