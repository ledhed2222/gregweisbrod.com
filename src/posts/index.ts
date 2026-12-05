// What the markdown plugin in vite.config.ts turns each .md file into.
export interface CompiledPost {
  readonly title: string
  readonly date: string
  readonly summary: string
  readonly html: string
}

// Eager, so every post's full text ships in one chunk with the blog pages.
// Split bodies into lazy imports once there are enough posts for that to
// matter.
const MODULES = import.meta.glob<CompiledPost>('./*.md', {
  eager: true,
  import: 'default',
})

export const POSTS = Object.entries(MODULES)
  .map(([file, compiled]) => ({
    slug: file.slice('./'.length, -'.md'.length),
    ...compiled,
  }))
  .sort((a, b) => b.date.localeCompare(a.date))
