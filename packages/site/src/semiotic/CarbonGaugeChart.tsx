import { useEffect, useMemo, useRef } from 'react'
import { GaugeChart, type GaugeChartProps } from 'semiotic/ordinal'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createGaugeProps,
  createSemioticTheme,
  resolveGaugeDelta,
  type CarbonSemioticTheme,
  type SemioticGaugePresetOptions,
  type SemioticGaugeProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticGaugeProps extends GaugeChartProps ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonGaugeChartProps extends Omit<SemioticGaugePresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Gauge chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `GaugeChart` + Carbon toolbar.
 *
 * Supplies a native SVG `<g>` via `centerContent` so the main value (IBM Plex Sans,
 * weight 300) and optional coloured delta indicator (`▼` / `▲`) match Carbon Charts.
 */
export function CarbonGaugeChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  min,
  max,
  unit,
  type = 'semi',
  status,
  customColor,
  delta,
  description,
  summary,
  width,
  height,
}: CarbonGaugeChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createGaugeProps(data, {
        title,
        min,
        max,
        unit,
        type,
        status,
        customColor,
        delta,
        description,
        summary,
        width,
        height,
        themeKey: theme,
      }),
    [
      data,
      title,
      min,
      max,
      unit,
      type,
      status,
      customColor,
      delta,
      description,
      summary,
      width,
      height,
      theme,
    ],
  )
  const deltaInfo = useMemo(
    () => resolveGaugeDelta(data, { delta, status, unit, themeKey: theme }),
    [data, delta, status, unit, theme],
  )

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      {
        type: 'gauge',
        data,
        backgroundColor: tokens[theme].background,
      },
      { title: toolbarTitle ?? title ?? 'Gauge chart' },
    )
    return () => handle.destroy()
  }, [data, title, toolbarTitle, toolbar, theme])

  const valueText = props.valueFormat(props.value)
  const mainY = deltaInfo ? (type === 'full' ? -8 : -22) : type === 'full' ? 0 : -12
  const deltaY = type === 'full' ? 22 : 8
  const fontFamily = semioticTheme.typography.fontFamily
  const valueColor = tokens[theme].textPrimary

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <GaugeChart
          {...props}
          centerContent={
            <g textAnchor="middle" style={{ fontFamily }}>
              <text
                y={mainY}
                dominantBaseline="central"
                fontSize={42}
                fontWeight={300}
                fill={valueColor}
              >
                {valueText}
              </text>
              {deltaInfo && (
                <text
                  y={deltaY}
                  dominantBaseline="central"
                  fontSize={14}
                  fontWeight={400}
                  fill={deltaInfo.color}
                >
                  <tspan fontSize={12}>{deltaInfo.triangle}</tspan>
                  <tspan>{` ${deltaInfo.text}`}</tspan>
                </text>
              )}
            </g>
          }
        />
      </ThemeProvider>
    </div>
  )
}
