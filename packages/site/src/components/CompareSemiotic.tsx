import React from 'react'
import type { ThemeKey } from '@carbon/echarts-theme'
import { useTheme } from './ThemeContext'
import type { CarbonChartExample } from './CarbonChart'
import { CompareShell } from './CompareShell'
import { makeSemioticReact } from './frameworkTemplates'
import type { FrameworkTab } from './frameworkTemplates'

/** Props every Semiotic chart wrapper (CarbonLineChart, …) must accept from CompareSemiotic. */
export interface SemioticChartBaseProps {
  theme?: ThemeKey
  /** Chart height in pixels (Semiotic frames are sized in pixels). */
  height?: number
  /** Title used by the toolbar (export file names). */
  toolbarTitle?: string
}

export interface CompareSemioticProps<P extends SemioticChartBaseProps> {
  title: string
  /** Vanilla class name string from chartTypes.vanilla, e.g. 'LineChart' */
  chartClass?: string
  /** Inline Carbon Charts example (rendered via vanilla @carbon/charts) */
  carbonExample?: CarbonChartExample
  /** Whether this is an extended chart (no Carbon Charts equivalent) */
  extended?: boolean
  /** Override the chart height, e.g. '400px' (default: '320px'). */
  height?: string
  /** Variant file source shown in the React tab (see `makeSemioticReact`). */
  optionCode?: string
  /** Raw chart data array shown in the "Chart data" tab as formatted JSON. */
  chartData?: unknown[]
  /** Semiotic chart wrapper, e.g. CarbonLineChart. */
  chart: React.ComponentType<P>
  /** Props for the chart wrapper, without the ones CompareSemiotic supplies (theme, height, toolbar title). */
  chartProps: Omit<P, keyof SemioticChartBaseProps>
}

/** Semiotic uses pixel numbers; the Carbon examples use CSS strings such as '400px'. */
function toPixels(height: string): number {
  const px = parseFloat(height)
  return Number.isFinite(px) ? px : 320
}

/** Semiotic + Carbon theme, optionally compared against Carbon Charts. */
export function CompareSemiotic<P extends SemioticChartBaseProps>({
  title,
  chartClass,
  carbonExample,
  extended = false,
  height,
  optionCode,
  chartData,
  chart: Chart,
  chartProps,
}: CompareSemioticProps<P>) {
  const { theme } = useTheme()

  // Mirror the Carbon Charts height when provided; explicit `height` prop takes
  // precedence, then Carbon Charts options height, then the 320 px default.
  const carbonHeight =
    carbonExample?.options && 'height' in carbonExample.options
      ? (carbonExample.options as { height?: string }).height
      : undefined
  const chartHeight = toPixels(height ?? carbonHeight ?? '320px')

  const codeTabs: Partial<Record<FrameworkTab, string>> = {}
  if (optionCode) codeTabs.react = makeSemioticReact(optionCode)
  if (chartData) codeTabs.data = JSON.stringify(chartData, null, 2)

  const props = { ...chartProps, theme, height: chartHeight, toolbarTitle: title } as unknown as P

  return (
    <CompareShell
      title={title}
      chartClass={chartClass}
      carbonExample={carbonExample}
      extended={extended}
      engineLabel="Semiotic + carbon theme"
      codeTabs={codeTabs}
    >
      <div className="compare__chart-wrap">
        <Chart {...props} />
      </div>
    </CompareShell>
  )
}
