import { useEffect, useMemo, useRef } from 'react'
import { StackedBarChart, type StackedBarChartProps } from 'semiotic/ordinal'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createMeterProps,
  createSemioticTheme,
  resolveMeterMeta,
  type CarbonSemioticTheme,
  type MeterRow,
  type SemioticMeterPresetOptions,
  type SemioticMeterProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticMeterProps extends StackedBarChartProps<MeterRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonMeterChartProps extends Omit<SemioticMeterPresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Meter chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `StackedBarChart` configured as a
 * horizontal Carbon Meter (simple or proportional) + Carbon toolbar.
 *
 * Adds Carbon's compact header row (label/breakdown, percentage/total, status dot),
 * optional peak marker, and proportional swatch legend (excluding the unfilled track).
 */
export function CarbonMeterChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  total,
  proportional = false,
  unit,
  statusRanges,
  peak,
  barColor,
  totalFormatter,
  breakdownFormatter,
  description,
  summary,
  width,
  height,
}: CarbonMeterChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const presetOpts = useMemo<SemioticMeterPresetOptions>(
    () => ({
      title,
      total,
      proportional,
      unit,
      statusRanges,
      peak,
      barColor,
      totalFormatter,
      breakdownFormatter,
      description,
      summary,
      width,
      height,
      themeKey: theme,
    }),
    [
      title,
      total,
      proportional,
      unit,
      statusRanges,
      peak,
      barColor,
      totalFormatter,
      breakdownFormatter,
      description,
      summary,
      width,
      height,
      theme,
    ],
  )
  const meta = useMemo(() => resolveMeterMeta(data, presetOpts), [data, presetOpts])
  const props = useMemo(() => createMeterProps(data, presetOpts), [data, presetOpts])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      {
        type: 'meter',
        data,
        backgroundColor: tokens[theme].background,
      },
      { title: toolbarTitle ?? title ?? 'Meter chart' },
    )
    return () => handle.destroy()
  }, [data, title, toolbarTitle, toolbar, theme])

  const t = tokens[theme]
  const barHeight = proportional ? 28 : 20
  const axisSpace = 22
  const peakPct =
    peak !== undefined && meta.total > 0
      ? Math.max(0, Math.min(100, (peak / meta.total) * 100))
      : null

  const totalText = totalFormatter
    ? totalFormatter(meta.total)
    : `${meta.total.toLocaleString()}${meta.unit ? ` ${meta.unit}` : ''}`
  const breakdownText = breakdownFormatter
    ? breakdownFormatter({ datasetsTotal: meta.datasetsTotal, total: meta.total })
    : `${meta.datasetsTotal.toLocaleString()}${meta.unit ? ` ${meta.unit}` : ''} used`

  const statusSymbol =
    meta.status === 'danger'
      ? '●'
      : meta.status === 'warning'
        ? '▲'
        : meta.status === 'success'
          ? '✓'
          : null

  return (
    <div
      ref={wrapRef}
      style={{
        position: 'relative',
        fontFamily: semioticTheme.typography.fontFamily,
        color: t.textPrimary,
        padding: '16px 16px 12px',
        minHeight: height ? `${height}px` : undefined,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      {/* Header row matching Carbon Meter title/percentage or proportional breakdown/total */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          fontSize: 12,
          paddingRight: toolbar ? 132 : 0,
        }}
      >
        <div
          title={proportional ? breakdownText : meta.label}
          style={{
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: t.textPrimary,
            fontWeight: proportional ? 400 : 600,
          }}
        >
          {proportional ? breakdownText : meta.label}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            flexShrink: 0,
            color: t.textSecondary,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span>{proportional ? totalText : `${meta.percentage}%`}</span>
          {statusSymbol && meta.statusColor && (
            <span
              aria-label={`Status: ${meta.status}`}
              style={{ color: meta.statusColor, fontSize: 11, lineHeight: 1 }}
            >
              {statusSymbol}
            </span>
          )}
        </div>
      </div>

      {/* Horizontal stacked bar rendered by Semiotic StackedBarChart */}
      <div style={{ position: 'relative', height: barHeight + axisSpace }}>
        <ThemeProvider theme={semioticTheme}>
          <StackedBarChart
            {...props}
            title={undefined}
            height={barHeight + axisSpace}
            frameProps={{
              margin: { top: 0, right: 0, bottom: axisSpace, left: 0 },
            }}
          />
        </ThemeProvider>
        {peakPct !== null && (
          <div
            aria-label={`Peak: ${peak}`}
            title={`Peak: ${peak}`}
            style={{
              position: 'absolute',
              top: 0,
              height: barHeight,
              left: `${peakPct}%`,
              width: 2,
              backgroundColor: t.textPrimary,
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {/* Proportional legend (excludes internal track segment) */}
      {proportional && meta.legend.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', fontSize: 12 }}>
          {meta.legend.map((item) => (
            <span
              key={item.group}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: t.textSecondary,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: item.color,
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              <span>
                {item.group} ({item.value.toLocaleString()})
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
