import { useParams } from 'react-router'

import { Header } from '../../components'
import { POSTS, formatDate } from '../../routes/posts'
import NotFound from '../NotFound'

import './index.scss'

// ponytail: eager glob bundles every post into this chunk; switch to a lazy
// glob once there are enough posts for that to matter.
const BODIES = import.meta.glob<string>('../../posts/*.md', {
  eager: true,
  import: 'default',
})

export default function BlogPost() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  const body = BODIES[`../../posts/${slug}.md`]

  if (post && body) {
    return (
      <article className="BlogPost">
        <Header>{post.title}</Header>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <div
          className="BlogPostBody"
          // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml -- our own Markdown from src/posts, compiled at build time
          dangerouslySetInnerHTML={{ __html: body }}
        />
      </article>
    )
  }
  return <NotFound />
}
