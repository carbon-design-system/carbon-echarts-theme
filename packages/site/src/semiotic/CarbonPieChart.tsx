import { useEffect, useMemo, useRef } from 'react'
import { PieChart, type PieChartProps } from 'semiotic/ordinal'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createPieProps,
  createSemioticTheme,
  type PiePresetOptions,
  type PieRow,
  type CarbonSemioticTheme,
  type SemioticPieProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticPieProps extends PieChartProps<PieRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonPieChartProps extends Omit<PiePresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Pie chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `PieChart` + Carbon toolbar.
 */
export function CarbonPieChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  valueMapsTo,
  valueFormatter,
  description,
  summary,
  colors,
  width,
  height,
  startAngle,
  showLegend,
  legendPosition,
  legendInteraction,
  loading,
}: CarbonPieChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createPieProps(data, {
        title,
        valueMapsTo,
        valueFormatter,
        description,
        summary,
        colors,
        width,
        height,
        startAngle,
        showLegend,
        legendPosition,
        legendInteraction,
        loading,
        themeKey: theme,
      }),
    [
      data,
      title,
      valueMapsTo,
      valueFormatter,
      description,
      summary,
      colors,
      width,
      height,
      startAngle,
      showLegend,
      legendPosition,
      legendInteraction,
      loading,
      theme,
    ],
  )

  // The toolbar's table and exports use the preset's `{ group, value }` rows, which also covers
  // data whose values sit under another field (`valueMapsTo`).
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      {
        type: 'pie',
        data: props.data,
        backgroundColor: tokens[theme].background,
      },
      { title: toolbarTitle ?? title ?? 'Pie chart' },
    )
    return () => handle.destroy()
  }, [props.data, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <PieChart {...props} />
      </ThemeProvider>
    </div>
  )
}
