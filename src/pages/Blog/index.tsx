import { Header, InternalLink, Paragraph } from '../../components'
import { POSTS, formatDate } from '../../posts'

import './index.scss'

export default function Blog() {
  return (
    <div className="Blog">
      <Header>Blog</Header>
      <ul>
        {POSTS.map(({ slug, title, date, summary }) => (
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
