import {
  FormattedDate,
  Header,
  InternalLink,
  Paragraph,
} from '../../components'
import { POSTS } from '../../posts'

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
            <FormattedDate date={date} />
            <Paragraph>{summary}</Paragraph>
          </li>
        ))}
      </ul>
    </div>
  )
}
