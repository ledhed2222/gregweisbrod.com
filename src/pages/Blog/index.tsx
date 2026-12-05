import { Header, InternalLink, Paragraph } from '../../components'
import { POSTS, formatDate } from '../../routes/posts'

import './index.scss'

export default function Blog() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="Blog">
      <Header>Blog</Header>
      <ul>
        {posts.map(({ slug, title, date, summary }) => (
          <li key={slug}>
            <Header as="h2" className="small">
              <InternalLink to={`/blog/${slug}`}>{title}</InternalLink>
            </Header>
            <time dateTime={date}>{formatDate(date)}</time>
            <Paragraph>{summary}</Paragraph>
          </li>
        ))}
      </ul>
    </div>
  )
}
