import React from 'react'
import { Toggle } from '@carbon/react'
import { useCompareContext } from './CompareContext'
import { CarbonChart } from './CarbonChart'
import type { CarbonChartExample } from './CarbonChart'
import { FRAMEWORK_TABS, TAB_LABELS } from './frameworkTemplates'
import type { FrameworkTab } from './frameworkTemplates'

export interface CompareShellProps {
  title: string
  /** Vanilla class name string from chartTypes.vanilla, e.g. 'SimpleBarChart' */
  chartClass?: string
  /** Inline Carbon Charts example (rendered via vanilla @carbon/charts) */
  carbonExample?: CarbonChartExample
  /** Whether this is an extended chart (no Carbon Charts equivalent) */
  extended?: boolean
  /**
   * Set when the engine cannot draw this example yet. The text is shown in a banner, the engine
   * panel is skipped and the Carbon Charts chart is shown in its place.
   */
  unsupported?: string
  /** Label above the engine chart; shown only when a Carbon Charts comparison is available. */
  engineLabel: string
  /**
   * The engine chart. Rendered inside the engine panel, below the label —
   * include any wrapper element (toolbar mount point, skeleton) the engine needs.
   * Omitted when `unsupported` is set.
   */
  children?: React.ReactNode
  /** Optional launcher bar (e.g. StackBlitz buttons) rendered below the engine panel. */
  launchers?: React.ReactNode
  /** Code shown in the tabs under the chart, keyed by tab. Tabs without content are hidden. */
  codeTabs: Partial<Record<FrameworkTab, string>>
}

/**
 * Engine-neutral layout shared by every Compare variant: header, engine panel,
 * "Compare with Carbon Charts" toggle + panel, and the code tabs.
 */
export function CompareShell({
  title,
  chartClass,
  carbonExample,
  extended = false,
  unsupported,
  engineLabel,
  children,
  launchers,
  codeTabs,
}: CompareShellProps) {
  const { expandAll } = useCompareContext()
  const [codeCopied, setCodeCopied] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<FrameworkTab>('react')

  // `showCarbon` is derived from expandAll (page-level toggle) but can be
  // overridden locally.
  const [carbonToggle, setCarbonToggle] = React.useState<[boolean, boolean]>([expandAll, expandAll])
  const showCarbon = expandAll !== carbonToggle[0] ? expandAll : carbonToggle[1]
  function setShowCarbon(value: boolean) {
    setCarbonToggle([expandAll, value])
  }

  const canCompare = !extended && !!carbonExample && !!chartClass
  // Unsupported examples always show the Carbon chart, since the engine has nothing to compare.
  const carbonVisible = canCompare && (showCarbon || !!unsupported)

  const visibleTabs = FRAMEWORK_TABS.filter((t) => codeTabs[t] !== undefined)
  const hasCode = visibleTabs.length > 0

  // Keep activeTab in sync if the current tab disappears (e.g. no chartData)
  const resolvedTab: FrameworkTab =
    codeTabs[activeTab] !== undefined ? activeTab : (visibleTabs[0] ?? 'react')

  const activeCode = codeTabs[resolvedTab] ?? ''

  function handleCopyCode() {
    if (!activeCode) return
    void navigator.clipboard.writeText(activeCode).then(() => {
      setCodeCopied(true)
      setTimeout(() => setCodeCopied(false), 2000)
    })
  }

  return (
    <div className="compare">
      <div className="compare__header">
        <h3 className="compare__title">{title}</h3>
      </div>

      {extended && (
        <div className="compare__extended-banner">
          This chart type has no Carbon Charts equivalent. Styled with{' '}
          <code>@carbon/echarts-theme</code>.
        </div>
      )}

      {unsupported && (
        <div className="compare__extended-banner">Not yet supported: {unsupported}</div>
      )}

      {/* Engine panel — shown unless the engine cannot draw this example */}
      {!unsupported && (
        <div className="compare__panel compare__panel--echarts">
          {canCompare && <div className="compare__panel-label">{engineLabel}</div>}
          {children}
        </div>
      )}

      {launchers}

      {/* Compare toggle — only when a Carbon Charts equivalent exists */}
      {canCompare && !unsupported && (
        <div className="compare__toggle">
          <Toggle
            id={`compare-toggle-${title.replace(/\s+/g, '-').toLowerCase()}`}
            labelText="Compare with Carbon Charts"
            hideLabel
            labelA="Compare with Carbon Charts"
            labelB="Compare with Carbon Charts"
            toggled={showCarbon}
            onToggle={(checked: boolean) => setShowCarbon(checked)}
            size="sm"
          />
        </div>
      )}

      {/* Carbon Charts panel — revealed below when toggle is on */}
      {carbonVisible && carbonExample && chartClass && (
        <div className="compare__panel compare__panel--carbon">
          <div className="compare__panel-label">Carbon Charts</div>
          <div className="carbon-chart-holder">
            <CarbonChart chartClass={chartClass} example={carbonExample} />
          </div>
        </div>
      )}

      {hasCode && (
        <div className="compare__code">
          <div className="compare__code-bar">
            {visibleTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`compare__code-tab${resolvedTab === tab ? ' compare__code-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {TAB_LABELS[tab]}
              </button>
            ))}
            <button
              type="button"
              className="compare__code-copy"
              onClick={handleCopyCode}
              aria-label="Copy code to clipboard"
            >
              {codeCopied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre className="compare__code-content">
            <code>{activeCode}</code>
          </pre>
        </div>
      )}
    </div>
  )
}
