import clsx from 'clsx'

import { ComponentProps } from '../types'

import './index.scss'

type Props = Omit<ComponentProps, 'children'> & {
  date: string
}

// Takes a 'YYYY-MM-DD' date.
export default function FormattedDate({ date, className }: Props) {
  // Parsed as local midnight: a bare 'YYYY-MM-DD' is UTC and shows the day
  // before in US time zones.
  const formatted = new Date(`${date}T00:00`).toLocaleDateString('en-US', {
    dateStyle: 'long',
  })

  return (
    <time dateTime={date} className={clsx('FormattedDate', className)}>
      {formatted}
    </time>
  )
}
