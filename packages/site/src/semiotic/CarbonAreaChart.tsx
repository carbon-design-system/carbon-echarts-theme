import { useEffect, useMemo, useRef, useState } from 'react'
import { AreaChart, MinimapChart, StackedAreaChart, type AreaChartProps } from 'semiotic/xy'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createAreaProps,
  createMinimapAreaProps,
  createSemioticTheme,
  createStackedAreaProps,
  type AreaPresetOptions,
  type AreaRow,
  type CarbonSemioticTheme,
  type SemioticAreaProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticAreaProps extends AreaChartProps<AreaRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonAreaChartProps extends Omit<AreaPresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Stack the areas (Carbon `StackedAreaChart`). */
  stacked?: boolean
  /**
   * Stacked only: add a row with this label to the tooltip, showing the difference between the
   * largest and smallest value at the hovered x (Carbon `tooltip.showTotal` + `customTotalCalculation`).
   */
  deltaTooltip?: string
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Area chart'`. */
  toolbarTitle?: string
}

interface TooltipSeries {
  group: string
  value: number
  color?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `AreaChart` / `StackedAreaChart` /
 * `MinimapChart` + Carbon toolbar.
 */
export function CarbonAreaChart({
  data,
  theme = 'white',
  stacked,
  deltaTooltip,
  toolbar = true,
  toolbarTitle,
  title,
  xLabel,
  yLabel,
  curve,
  timeSeries,
  areaOpacity,
  lineWidth,
  showPoints,
  pointRadius,
  showLegend,
  legendPosition,
  legendInteraction,
  colors,
  width,
  height,
  loading,
  bounds,
  highlights,
  sparkline,
  zoomBar,
  percentage,
}: CarbonAreaChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const preset = useMemo(() => {
    const opts: AreaPresetOptions = {
      title,
      xLabel,
      yLabel,
      curve,
      timeSeries,
      areaOpacity,
      lineWidth,
      showPoints,
      pointRadius,
      showLegend,
      legendPosition,
      legendInteraction,
      colors,
      width,
      height,
      loading,
      bounds,
      highlights,
      sparkline,
      zoomBar,
      percentage,
      themeKey: theme,
    }
    if (stacked) return { kind: 'stacked' as const, props: createStackedAreaProps(data, opts) }
    if (zoomBar) return { kind: 'minimap' as const, props: createMinimapAreaProps(data, opts) }
    return { kind: 'area' as const, props: createAreaProps(data, opts) }
  }, [
    data,
    title,
    xLabel,
    yLabel,
    curve,
    timeSeries,
    areaOpacity,
    lineWidth,
    showPoints,
    pointRadius,
    showLegend,
    legendPosition,
    legendInteraction,
    colors,
    width,
    height,
    loading,
    bounds,
    highlights,
    sparkline,
    zoomBar,
    percentage,
    stacked,
    theme,
  ])

  const tooltip = useMemo(
    () =>
      deltaTooltip
        ? {
            mode: 'multi' as const,
            content: (d: Record<string, unknown>) => {
              const series = (d.allSeries ?? []) as TooltipSeries[]
              const values = series.map((s) => s.value)
              const delta = values.length ? Math.max(...values) - Math.min(...values) : 0
              // Semiotic interpolates between data points, so round the values for display.
              const format = (v: number) => Math.round(v).toLocaleString('en-US')
              const date = new Date(d.xValue as number | Date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                timeZone: 'UTC',
              })
              return (
                <div>
                  <div style={{ fontWeight: 600 }}>{date}</div>
                  {series.map((s) => (
                    <div key={s.group}>
                      <span style={{ color: s.color }}>■</span> {s.group}: {format(s.value)}
                    </div>
                  ))}
                  <div style={{ fontWeight: 600 }}>
                    {deltaTooltip}: {format(delta)}
                  </div>
                </div>
              )
            },
          }
        : undefined,
    [deltaTooltip],
  )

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
        type: stacked ? 'stacked-area' : 'area',
        data,
        backgroundColor: tokens[theme].background,
      },
      { title: toolbarTitle ?? title ?? 'Area chart' },
    )
    return () => handle.destroy()
  }, [data, title, toolbarTitle, toolbar, theme, stacked])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        {preset.kind === 'stacked' && <StackedAreaChart {...preset.props} tooltip={tooltip} />}
        {preset.kind === 'minimap' && wrapWidth !== undefined && (
          <MinimapChart {...preset.props} responsiveWidth={false} width={wrapWidth} />
        )}
        {preset.kind === 'area' && <AreaChart {...preset.props} />}
      </ThemeProvider>
    </div>
  )
}
