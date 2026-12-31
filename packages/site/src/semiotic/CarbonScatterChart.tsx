import { useEffect, useMemo, useRef } from 'react'
import { Scatterplot, type ScatterplotProps } from 'semiotic/xy'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createScatterProps,
  createSemioticTheme,
  type ScatterPresetOptions,
  type ScatterRow,
  type CarbonSemioticTheme,
  type SemioticScatterProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticScatterProps extends ScatterplotProps<ScatterRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonScatterChartProps extends Omit<ScatterPresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Scatter chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `Scatterplot` + Carbon toolbar.
 */
export function CarbonScatterChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  xLabel,
  yLabel,
  timeSeries,
  description,
  summary,
  pointRadius,
  pointOpacity,
  colors,
  width,
  height,
  showLegend,
  legendPosition,
  legendInteraction,
  loading,
}: CarbonScatterChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createScatterProps(data, {
        title,
        xLabel,
        yLabel,
        timeSeries,
        description,
        summary,
        pointRadius,
        pointOpacity,
        colors,
        width,
        height,
        showLegend,
        legendPosition,
        legendInteraction,
        loading,
        themeKey: theme,
      }),
    [
      data,
      title,
      xLabel,
      yLabel,
      timeSeries,
      description,
      summary,
      pointRadius,
      pointOpacity,
      colors,
      width,
      height,
      showLegend,
      legendPosition,
      legendInteraction,
      loading,
      theme,
    ],
  )

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      { type: 'scatter', data: props.data, backgroundColor: tokens[theme].background },
      { title: toolbarTitle ?? title ?? 'Scatter chart' },
    )
    return () => handle.destroy()
  }, [props.data, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <Scatterplot {...props} />
      </ThemeProvider>
    </div>
  )
}
