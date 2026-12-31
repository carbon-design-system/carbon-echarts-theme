import React from 'react'
import { Toggle } from '@carbon/react'
import { CompareContext } from './CompareContext'

interface ExpandAllGroupProps {
  /** Unique id for the toggle, e.g. `line-echarts` */
  id: string
  children: React.ReactNode
}

/**
 * "Expand all comparisons" toggle plus the CompareContext it controls.
 * Wrap a group of <Compare>/<ExampleEmbed> instances — e.g. the contents of one tab panel.
 */
export function ExpandAllGroup({ id, children }: ExpandAllGroupProps) {
  const [expandAll, setExpandAll] = React.useState(false)

  return (
    <>
      <div className="chart-page__examples-toolbar">
        <Toggle
          id={`expand-all-${id}`}
          labelText="Expand all comparisons"
          hideLabel
          labelA="Expand all comparisons"
          labelB="Expand all comparisons"
          toggled={expandAll}
          onToggle={(checked: boolean) => setExpandAll(checked)}
          size="sm"
        />
      </div>
      <CompareContext.Provider value={{ expandAll }}>{children}</CompareContext.Provider>
    </>
  )
}
