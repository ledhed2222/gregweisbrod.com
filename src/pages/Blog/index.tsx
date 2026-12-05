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
        {POSTS.map(({ slug, title, date, summary, image }) => (
          <li key={slug}>
            {image && (
              <InternalLink to={`/blog/${slug}`}>
                <img
                  src={image.src}
                  className="BlogEntryImg"
                  alt={image.alt}
                  loading="lazy"
                />
              </InternalLink>
            )}
            <div className="BlogEntryCopy">
              <Header as="h2" className="small">
                <InternalLink to={`/blog/${slug}`}>{title}</InternalLink>
              </Header>
              <FormattedDate date={date} />
              <Paragraph>{summary}</Paragraph>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
