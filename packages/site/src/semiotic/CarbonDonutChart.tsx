import { useEffect, useMemo, useRef } from 'react'
import { DonutChart, type DonutChartProps } from 'semiotic/ordinal'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import {
  IBM_PLEX_FONT_FAMILY,
  tokens,
  type ThemeKey,
  type ChartTabularData,
} from '@carbon/echarts-theme'
import {
  createDonutProps,
  createSemioticTheme,
  donutCenterText,
  type DonutPresetOptions,
  type PieRow,
  type CarbonSemioticTheme,
  type SemioticDonutProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticDonutProps extends DonutChartProps<PieRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonDonutChartProps extends Omit<DonutPresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Donut chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `DonutChart` + Carbon toolbar.
 */
export function CarbonDonutChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  valueMapsTo,
  innerRadius,
  centerLabel,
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
}: CarbonDonutChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createDonutProps(data, {
        title,
        valueMapsTo,
        innerRadius,
        centerLabel,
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
      innerRadius,
      centerLabel,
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

  // Carbon draws the formatted total in the hole with the label under it.
  const center = useMemo(
    () => donutCenterText(props.data, { centerLabel }),
    [props.data, centerLabel],
  )
  const hasSlices = props.data.length > 0

  // The toolbar's table and exports use the preset's `{ group, value }` rows, which also covers
  // data whose values sit under another field (`valueMapsTo`).
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      {
        type: 'donut',
        data: props.data,
        backgroundColor: tokens[theme].background,
      },
      { title: toolbarTitle ?? title ?? 'Donut chart' },
    )
    return () => handle.destroy()
  }, [props.data, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <DonutChart
          {...props}
          centerContent={
            hasSlices ? (
              <g fontFamily={IBM_PLEX_FONT_FAMILY} textAnchor="middle">
                <text y={center.label ? 0 : 10} fontSize={28} fill={tokens[theme].textPrimary}>
                  {center.total}
                </text>
                {center.label && (
                  <text y={20} fontSize={12} fill={tokens[theme].textSecondary}>
                    {center.label}
                  </text>
                )}
              </g>
            ) : undefined
          }
        />
      </ThemeProvider>
    </div>
  )
}
