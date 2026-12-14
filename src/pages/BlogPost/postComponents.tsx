import type { MDXComponents } from 'mdx/types'
import type { ComponentPropsWithoutRef } from 'react'

import { ExternalLink, InternalLink } from '../../components'

// What MDX renders each Markdown element as, so posts go through the site's
// components, plus components every post can use by name.
export const POST_COMPONENTS: MDXComponents = {
  a({ href = '', children }) {
    const isExternal = /^[a-z][a-z\d+.-]*:/i.test(href)
    if (isExternal) {
      return <ExternalLink href={href}>{children}</ExternalLink>
    }
    return <InternalLink to={href}>{children}</InternalLink>
  },
  // MDX leaves ![alt](./x.webp) as a literal path that 404s once built. Local
  // media must be imported: import x from './x.webp', then src={x}.
  img(props) {
    if (props.src?.startsWith('.')) {
      throw new Error(
        `Import ${props.src} in the post and pass it as src={...}: a relative path breaks once built.`,
      )
    }
    return <img alt="" {...props} />
  },
  // Available in every post without an import: <Video src={clip} controls />.
  // JSX tags in MDX bypass this map, so a bare <video> would miss the
  // preload. Without one a video is a blank box until played; metadata loads
  // just enough for its first frame. A post can still pass its own.
  Video(props: ComponentPropsWithoutRef<'video'>) {
    return <video preload="metadata" {...props} />
  },
}
