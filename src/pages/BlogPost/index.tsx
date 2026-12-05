import { useParams } from 'react-router'

import { Header } from '../../components'
import { POSTS, formatDate } from '../../posts'
import NotFound from '../NotFound'

import './index.scss'

export default function BlogPost() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)

  if (post) {
    return (
      <article className="BlogPost">
        <Header>{post.title}</Header>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <div
          className="BlogPostBody"
          // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml -- our own Markdown from src/posts, compiled at build time
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    )
  }
  return <NotFound />
}
