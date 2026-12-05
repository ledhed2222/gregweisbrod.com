import { useParams } from 'react-router'

import { FormattedDate, Header } from '../../components'
import { POSTS } from '../../posts'
import NotFound from '../NotFound'

import { POST_COMPONENTS } from './postComponents'

import './index.scss'

export default function BlogPost() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)

  if (!post) {
    return <NotFound />
  }
  return (
    <article className="BlogPost">
      {post.image && (
        <img
          src={post.image.src}
          className="BlogPostImg"
          alt={post.image.alt}
        />
      )}
      <Header>{post.title}</Header>
      <FormattedDate date={post.date} />
      <div className="BlogPostBody">
        <post.Content components={POST_COMPONENTS} />
      </div>
    </article>
  )
}
