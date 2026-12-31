import React from 'react'
import type { EChartsOption } from 'echarts'
import ReactECharts from 'echarts-for-react'
import { Launch } from '@carbon/icons-react'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'
import { useTheme } from './ThemeContext'
import type { CarbonChartExample } from './CarbonChart'
import { CompareShell } from './CompareShell'

import { makeReact, makeAngular, makeVue, makeSvelte, makeVanilla } from './frameworkTemplates'
import type { FrameworkTab } from './frameworkTemplates'
import { FRAMEWORKS, FRAMEWORK_LABELS, getProject } from '../stackblitz'
import { openStackBlitz } from '../stackblitz/open'
import type { ProjectInput } from '../stackblitz'

// ── Props ─────────────────────────────────────────────────────────────────────

export interface CompareEChartsProps {
  title: string
  /** Vanilla class name string from chartTypes.vanilla, e.g. 'SimpleBarChart' */
  chartClass?: string
  /** Inline Carbon Charts example (rendered via vanilla @carbon/charts) */
  carbonExample?: CarbonChartExample
  /** ECharts option object */
  echartsOption: EChartsOption
  /** Whether this is an extended chart (no Carbon Charts equivalent) */
  extended?: boolean
  /**
   * When provided, renders a launcher bar below the chart: one StackBlitz button per framework.
   */
  stackblitz?: ProjectInput
  /**
   * Override the default chart height (default: '320px').
   * Useful for charts that need more vertical space, e.g. graph/network layouts.
   */
  height?: string
  /**
   * The chart-specific option construction code shown in framework tabs.
   * Should contain imports + (abbreviated) data + createXxxOptions() call.
   * Each framework tab wraps this with its own component boilerplate + toolbar.
   */
  optionCode?: string
  /**
   * Raw chart data array shown in the "Chart data" tab as formatted JSON.
   * Pass the full unabbreviated dataset here.
   */
  chartData?: unknown[]
  /**
   * When true, renders a Carbon-matching skeleton shimmer grid over the chart.
   * Equivalent to Carbon Charts `data: { loading: true }`.
   */
  showLoading?: boolean
  /** ECharts event handlers passed directly to ReactECharts onEvents prop. */
  onEvents?: Record<string, (...args: unknown[]) => unknown>
}

// ── Component ─────────────────────────────────────────────────────────────────

/** ECharts + Carbon theme, optionally compared against Carbon Charts. */
export function CompareECharts({
  title,
  chartClass,
  carbonExample,
  echartsOption,
  extended = false,
  stackblitz,
  height,
  optionCode,
  chartData,
  showLoading = false,
  onEvents,
}: CompareEChartsProps) {
  const { echartsTheme } = useTheme()
  const chartWrapRef = React.useRef<HTMLDivElement>(null)
  const toolbarRef = React.useRef<ReturnType<typeof createChartToolbar>>(null)
  // Holds the ECharts instance if onChartReady fires before the toolbar is created.
  const pendingInstanceRef =
    React.useRef<Parameters<ReturnType<typeof createChartToolbar>['update']>[0]>(null)

  // Mirror the Carbon Charts height when provided; explicit `height` prop takes
  // precedence, then Carbon Charts options height, then the 320 px default.
  const carbonHeight =
    carbonExample?.options && 'height' in carbonExample.options
      ? (carbonExample.options as { height?: string }).height
      : undefined
  const chartHeight = height ?? carbonHeight ?? '320px'

  // Mount toolbar shell using useLayoutEffect so it runs synchronously before the
  // browser paint — this guarantees the toolbar exists before ReactECharts fires
  // onChartReady (which resolves asynchronously after the echarts 'finished' event).
  // If onChartReady somehow fires first, the instance is stashed in pendingInstanceRef
  // and wired here immediately after toolbar creation.
  React.useLayoutEffect(() => {
    const wrap = chartWrapRef.current
    if (!wrap) return
    toolbarRef.current = createChartToolbar(wrap, null, { title, fullscreenTarget: wrap })
    if (pendingInstanceRef.current) {
      toolbarRef.current.update(pendingInstanceRef.current)
      pendingInstanceRef.current = null
    }
    return () => {
      toolbarRef.current?.destroy()
      toolbarRef.current = null
    }
  }, [title])

  // ── Build per-tab content ───────────────────────────────────────────────────

  const codeTabs: Partial<Record<FrameworkTab, string>> = {}
  if (optionCode) {
    codeTabs.react = makeReact(optionCode)
    codeTabs.angular = makeAngular(optionCode)
    codeTabs.vue = makeVue(optionCode)
    codeTabs.svelte = makeSvelte(optionCode)
    codeTabs.vanilla = makeVanilla(optionCode)
  }
  if (chartData) {
    codeTabs.data = JSON.stringify(chartData, null, 2)
  }

  // StackBlitz launchers — one runnable project per framework
  const launchers = stackblitz ? (
    <div className="compare__launchers" role="group" aria-label={`Open ${title} in StackBlitz`}>
      {FRAMEWORKS.filter((fw) => getProject[fw]).map((fw) => (
        <button
          key={fw}
          type="button"
          className="compare__launcher"
          aria-label={`Open ${title} as ${FRAMEWORK_LABELS[fw]} example in StackBlitz (opens in a new tab)`}
          onClick={() => openStackBlitz(fw, stackblitz)}
        >
          <span>{FRAMEWORK_LABELS[fw]}</span>
          <Launch size={16} aria-hidden="true" />
        </button>
      ))}
    </div>
  ) : undefined

  return (
    <CompareShell
      title={title}
      chartClass={chartClass}
      carbonExample={carbonExample}
      extended={extended}
      engineLabel="ECharts + carbon theme"
      launchers={launchers}
      codeTabs={codeTabs}
    >
      <div className="compare__chart-wrap" ref={chartWrapRef}>
        <ReactECharts
          option={echartsOption}
          theme={echartsTheme}
          style={{ height: chartHeight, width: '100%' }}
          opts={{ renderer: 'canvas' }}
          onChartReady={(inst) => {
            if (toolbarRef.current) {
              toolbarRef.current.update(inst)
            } else {
              // Toolbar not yet created (layout effect hasn't run) — stash for later.
              pendingInstanceRef.current = inst
            }
          }}
          onEvents={onEvents}
        />
        {showLoading && <div className="compare__skeleton" aria-hidden="true" />}
      </div>
    </CompareShell>
  )
}
