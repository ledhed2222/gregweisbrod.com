import type { MDXContent } from 'mdx/types'

// Each post is src/posts/<slug>/index.mdx, exporting this as `meta`.
export interface PostMeta {
  readonly title: string
  readonly date: string
  readonly summary: string
  readonly image?: { readonly src: string; readonly alt: string }
}

interface PostModule {
  meta: PostMeta | undefined
  default: MDXContent
}

// Eager, so every post's full text ships in one chunk with the blog pages.
// Split bodies into lazy imports once there are enough posts for that to
// matter.
const MODULES = import.meta.glob<PostModule>('./*/index.mdx', { eager: true })

// TypeScript can't see inside .mdx, so check meta here: a bad post then
// throws as soon as the blog loads, which the smoke tests catch.
function checkMeta(file: string, meta: PostMeta | undefined): PostMeta {
  const isValid =
    meta !== undefined &&
    typeof meta.title === 'string' &&
    meta.title !== '' &&
    typeof meta.summary === 'string' &&
    meta.summary !== '' &&
    /^\d{4}-\d{2}-\d{2}$/.test(meta.date) &&
    !Number.isNaN(new Date(`${meta.date}T00:00`).getTime()) &&
    (meta.image === undefined || Boolean(meta.image.src && meta.image.alt))
  if (isValid) {
    return meta
  }
  throw new Error(
    `${file}: export const meta needs a title, a summary, a real YYYY-MM-DD date, and an image only with both src and alt`,
  )
}

export const POSTS = Object.entries(MODULES)
  .map(([file, module]) => ({
    slug: file.slice('./'.length, -'/index.mdx'.length),
    ...checkMeta(file, module.meta),
    Content: module.default,
  }))
  .sort((a, b) => b.date.localeCompare(a.date))
