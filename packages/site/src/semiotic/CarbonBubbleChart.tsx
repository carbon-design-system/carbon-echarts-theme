import { useEffect, useMemo, useRef } from 'react'
import { BubbleChart, type BubbleChartProps } from 'semiotic/xy'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createBubbleProps,
  createSemioticTheme,
  type BubblePresetOptions,
  type BubbleRow,
  type CarbonSemioticTheme,
  type SemioticBubbleProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticBubbleProps extends BubbleChartProps<BubbleRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonBubbleChartProps extends Omit<BubblePresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Bubble chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `BubbleChart` + Carbon toolbar.
 */
export function CarbonBubbleChart({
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
  sizeField,
  dualDiscrete,
  sizeRange,
  bubbleOpacity,
  colors,
  width,
  height,
  showLegend,
  legendPosition,
  legendInteraction,
  loading,
}: CarbonBubbleChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createBubbleProps(data, {
        title,
        xLabel,
        yLabel,
        timeSeries,
        description,
        summary,
        sizeField,
        dualDiscrete,
        sizeRange,
        bubbleOpacity,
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
      sizeField,
      dualDiscrete,
      sizeRange,
      bubbleOpacity,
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
      { type: 'bubble', data: props.data, backgroundColor: tokens[theme].background },
      { title: toolbarTitle ?? title ?? 'Bubble chart' },
    )
    return () => handle.destroy()
  }, [props.data, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <BubbleChart {...props} />
      </ThemeProvider>
    </div>
  )
}
