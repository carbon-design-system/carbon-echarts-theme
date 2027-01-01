import { useEffect, useMemo, useRef } from 'react'
import {
  BarChart,
  GroupedBarChart,
  StackedBarChart,
  type BarChartProps,
  type GroupedBarChartProps,
  type StackedBarChartProps,
} from 'semiotic/ordinal'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createBarProps,
  createFloatingBarProps,
  createGroupedBarProps,
  createSemioticTheme,
  createStackedBarProps,
  type BarPresetOptions,
  type BarRow,
  type CarbonSemioticTheme,
  type FloatingBarRow,
  type SemioticBarProps,
  type SemioticFloatingBarProps,
  type SemioticGroupedBarProps,
  type SemioticStackedBarProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: the theme package declares structural types so it needs no
// `semiotic` dependency. These fail to compile if Semiotic's types diverge.
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _BarMatchesSemiotic = SemioticBarProps extends BarChartProps<BarRow> ? true : never
type _GroupedMatchesSemiotic =
  SemioticGroupedBarProps extends GroupedBarChartProps<BarRow> ? true : never
type _StackedMatchesSemiotic =
  SemioticStackedBarProps extends StackedBarChartProps<BarRow> ? true : never
type _FloatingMatchesSemiotic =
  SemioticFloatingBarProps extends StackedBarChartProps<FloatingBarRow> ? true : never
const _typeChecks: [
  _ThemeMatchesSemiotic,
  _BarMatchesSemiotic,
  _GroupedMatchesSemiotic,
  _StackedMatchesSemiotic,
  _FloatingMatchesSemiotic,
] = [true, true, true, true, true]
void _typeChecks

export interface CarbonBarChartProps extends Omit<BarPresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
}

/**
 * Convenience wrapper: Carbon-themed Semiotic bar chart + Carbon toolbar. `kind` picks
 * `BarChart` (default), `GroupedBarChart` or `StackedBarChart`; `floating` draws `[base, end]`
 * rows as a stacked bar with a transparent base. Adopters who want full control can instead
 * compose `ThemeProvider`, `createSemioticTheme`, a `create*BarProps` preset and
 * `createChartToolbar` themselves.
 */
export function CarbonBarChart({
  data,
  theme = 'white',
  toolbar = true,
  kind = 'simple',
  floating,
  title,
  ...presetOptions
}: CarbonBarChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const { xLabel, yLabel, horizontal, yDomain, thresholds, valueFormatter } = presetOptions
  const { description, summary, colors, width, height, legendPosition } = presetOptions
  const { legendInteraction, locale, truncateLabels, loading } = presetOptions

  const chart = useMemo(() => {
    const opts: BarPresetOptions = {
      title,
      xLabel,
      yLabel,
      horizontal,
      yDomain,
      thresholds,
      valueFormatter,
      description,
      summary,
      colors,
      width,
      height,
      legendPosition,
      legendInteraction,
      locale,
      truncateLabels,
      loading,
      themeKey: theme,
    }
    if (floating) return { kind: 'floating' as const, props: createFloatingBarProps(data, opts) }
    if (kind === 'grouped') return { kind, props: createGroupedBarProps(data, opts) }
    if (kind === 'stacked') return { kind, props: createStackedBarProps(data, opts) }
    return { kind: 'simple' as const, props: createBarProps(data, opts) }
  }, [
    data,
    kind,
    floating,
    title,
    xLabel,
    yLabel,
    horizontal,
    yDomain,
    thresholds,
    valueFormatter,
    description,
    summary,
    colors,
    width,
    height,
    legendPosition,
    legendInteraction,
    locale,
    truncateLabels,
    loading,
    theme,
  ])

  // The toolbar's table and exports use the flat Carbon rows, not the reshaped chart rows.
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      {
        type: 'bar',
        data,
        backgroundColor: tokens[theme].background,
      },
      { title: title ?? 'Bar chart' },
    )
    return () => handle.destroy()
  }, [data, title, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        {chart.kind === 'simple' && <BarChart {...chart.props} />}
        {chart.kind === 'grouped' && <GroupedBarChart {...chart.props} />}
        {chart.kind === 'stacked' && <StackedBarChart {...chart.props} />}
        {chart.kind === 'floating' && <StackedBarChart {...chart.props} />}
      </ThemeProvider>
    </div>
  )
}
