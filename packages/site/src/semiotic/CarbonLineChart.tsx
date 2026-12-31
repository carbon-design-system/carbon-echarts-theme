import { useEffect, useMemo, useRef, useState } from 'react'
import { LineChart, type LineChartProps } from 'semiotic/line'
import { MinimapChart, MultiAxisLineChart } from 'semiotic/xy'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createLineProps,
  createMinimapLineProps,
  createMultiAxisLineProps,
  createSemioticTheme,
  type LinePresetOptions,
  type LineRow,
  type CarbonSemioticTheme,
  type SemioticLineProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticLineProps extends LineChartProps<LineRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonLineChartProps extends Omit<LinePresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Line chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `LineChart` + Carbon toolbar.
 */
export function CarbonLineChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  xLabel,
  yLabel,
  axisLabelRotate,
  curve,
  step,
  timeSeries,
  logScale,
  yDomain,
  thresholds,
  valueFormatter,
  description,
  summary,
  showPoints,
  pointRadius,
  lineWidth,
  fillArea,
  areaOpacity,
  showLegend,
  colors,
  width,
  height,
  legendPosition,
  legendInteraction,
  loading,
  secondaryGroups,
  secondaryLabel,
  zoomBar,
}: CarbonLineChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const preset = useMemo(() => {
    const opts: LinePresetOptions = {
      title,
      xLabel,
      yLabel,
      axisLabelRotate,
      curve,
      step,
      timeSeries,
      logScale,
      yDomain,
      thresholds,
      valueFormatter,
      description,
      summary,
      showPoints,
      pointRadius,
      lineWidth,
      fillArea,
      areaOpacity,
      showLegend,
      colors,
      width,
      height,
      legendPosition,
      legendInteraction,
      loading,
      secondaryGroups,
      secondaryLabel,
      themeKey: theme,
    }
    if (secondaryGroups?.length) {
      return { kind: 'multiAxis' as const, props: createMultiAxisLineProps(data, opts) }
    }
    if (zoomBar) return { kind: 'minimap' as const, props: createMinimapLineProps(data, opts) }
    return { kind: 'line' as const, props: createLineProps(data, opts) }
  }, [
    data,
    title,
    xLabel,
    yLabel,
    axisLabelRotate,
    curve,
    step,
    timeSeries,
    logScale,
    yDomain,
    thresholds,
    valueFormatter,
    description,
    summary,
    showPoints,
    pointRadius,
    lineWidth,
    fillArea,
    areaOpacity,
    showLegend,
    colors,
    width,
    height,
    legendPosition,
    legendInteraction,
    loading,
    secondaryGroups,
    secondaryLabel,
    zoomBar,
    theme,
  ])
  // The toolbar's table and exports use the flat Carbon rows. The line preset reshapes them
  // (the dual-axis preset pivots them into one column per group), so pass the original rows.
  const toolbarData = preset.kind === 'line' ? preset.props.data : data

  // MinimapChart sizes its overview from a fixed width instead of following the container,
  // so measure the container and pass the width explicitly.
  const [wrapWidth, setWrapWidth] = useState<number>()
  const isMinimap = preset.kind === 'minimap'
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !isMinimap) return
    const observer = new ResizeObserver(([entry]) =>
      setWrapWidth(Math.floor(entry.contentRect.width)),
    )
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [isMinimap])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      {
        type: 'line',
        data: toolbarData,
        backgroundColor: tokens[theme].background,
      },
      { title: toolbarTitle ?? title ?? 'Line chart' },
    )
    return () => handle.destroy()
  }, [toolbarData, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        {preset.kind === 'multiAxis' && <MultiAxisLineChart {...preset.props} />}
        {preset.kind === 'minimap' && wrapWidth !== undefined && (
          <MinimapChart {...preset.props} responsiveWidth={false} width={wrapWidth} />
        )}
        {preset.kind === 'line' && <LineChart {...preset.props} />}
      </ThemeProvider>
    </div>
  )
}
