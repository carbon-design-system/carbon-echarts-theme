import React from 'react'
import { MDXProvider } from '@mdx-js/react'
import { UnorderedList, ListItem, Tag } from '@carbon/react'
import { ExpandAllGroup } from './ExpandAllGroup'

export interface ChartLibraryTag {
  label: string
  status: 'supported' | 'wip' | 'unsupported'
}

const TAG_TYPE = { supported: 'green', wip: 'blue', unsupported: 'gray' } as const
const TAG_STATUS_TEXT = {
  supported: 'Supported',
  wip: 'Work in progress',
  unsupported: 'Not supported',
} as const

interface ChartPageProps {
  title: string
  description?: string
  /** Libraries that support this chart — rendered as tags in the page header */
  libraries?: ChartLibraryTag[]
  /** MDX overview content — rendered as an intro paragraph above examples */
  overview: React.ReactNode
  /** One or more <Compare> instances */
  examples?: React.ReactNode
  /** v2 badge — shows "Examples coming in v2" banner instead of examples */
  v2Only?: boolean
  /**
   * When true, `examples` is tabbed and each tab panel wraps its own <ExpandAllGroup>,
   * so the page-level "Expand all comparisons" toggle is not rendered.
   */
  expandAllPerTab?: boolean
}

export function ChartPage({
  title,
  description,
  libraries,
  overview,
  examples,
  v2Only = false,
  expandAllPerTab = false,
}: ChartPageProps) {
  return (
    <div className="chart-page">
      <div className="chart-page__hero">
        <h1 className="chart-page__title">{title}</h1>
        {description && <p className="chart-page__description">{description}</p>}
        {libraries && (
          <div className="chart-page__libraries" aria-label="Supported libraries">
            {libraries.map(({ label, status }) => (
              <Tag key={label} type={TAG_TYPE[status]} size="md" title={TAG_STATUS_TEXT[status]}>
                {label}
                {status !== 'supported' && ` — ${TAG_STATUS_TEXT[status]}`}
              </Tag>
            ))}
          </div>
        )}
      </div>

      <div className="chart-page__body">
        <div className="chart-page__overview">
          <MDXProvider components={{ ul: UnorderedList, li: ListItem }}>{overview}</MDXProvider>
        </div>

        <div className="chart-page__examples">
          {v2Only ? (
            <div className="chart-page__v2-banner">
              <strong>Examples coming in v2.</strong> This chart type is on the roadmap. Check back
              in the next release for live side-by-side examples.
            </div>
          ) : (
            examples &&
            (expandAllPerTab ? (
              examples
            ) : (
              <ExpandAllGroup id={title.replace(/\s+/g, '-').toLowerCase()}>
                {examples}
              </ExpandAllGroup>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
