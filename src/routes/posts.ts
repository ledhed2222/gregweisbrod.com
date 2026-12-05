// Data only, like ./pages.ts: vite.config.ts imports this for the sitemap.
// Each slug's body lives in src/posts/<slug>.md.
export interface Post {
  readonly slug: string
  readonly title: string
  readonly date: string
  readonly summary: string
}

export const POSTS: readonly Post[] = [
  {
    slug: 'anki-notes',
    title: 'Claude teaches me things. Now I actually remember them.',
    date: '2026-12-05',
    summary:
      'A Claude plugin that turns what Claude just taught you into good Anki flashcards, in the right deck and in teaching order.',
  },
]

export function formatDate(date: string): string {
  // Parsed as local midnight: a bare 'YYYY-MM-DD' is UTC and shows the day
  // before in US time zones.
  return new Date(`${date}T00:00`).toLocaleDateString('en-US', {
    dateStyle: 'long',
  })
}
