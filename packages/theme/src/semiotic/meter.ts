import { alertColors } from '../palettes'
import { pickColors, type ChartTabularData } from '../presets/_transform'
import { tokens, type ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'

export type SemioticMeterStatus = 'success' | 'warning' | 'danger'

export interface SemioticMeterStatusRange {
  /** `[min, max]` range (inclusive start, exclusive end). */
  range: [number, number]
  status: SemioticMeterStatus
}

export interface SemioticMeterPresetOptions {
  /** Chart title text (and accessible name). */
  title?: string
  /** Total / maximum scale value. Defaults to `100` for simple meters, or sum of values for proportional meters. */
  total?: number
  /** Proportional (multi-segment stacked) meter. Default `false`. */
  proportional?: boolean
  /** Unit suffix displayed in the summary header (e.g. `'GB'`, `'MB'`, `'%'`). */
  unit?: string
  /** Status colour zones `[min, max] -> success | warning | danger`. */
  statusRanges?: SemioticMeterStatusRange[]
  /** Peak marker value along the horizontal scale. */
  peak?: number
  /** Custom bar fill colour (simple meters; overrides status range colour). */
  barColor?: string
  /** Optional custom formatter for the total text on proportional meters. */
  totalFormatter?: (total: number) => string
  /** Optional custom formatter for the breakdown summary on proportional meters. */
  breakdownFormatter?: (info: { datasetsTotal: number; total: number }) => string
  /** Screen reader description for accessibility (`aria-label`). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Carbon theme key. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
}

export interface MeterRow {
  category: string
  group: string
  value: number
}

/** Internal stack segment key representing the unfilled portion of the track. */
export const METER_TRACK_GROUP = '__meter_track__'

const STATUS_COLORS: Record<SemioticMeterStatus, string> = {
  danger: alertColors[0],
  warning: alertColors[1],
  success: alertColors[3],
}

/**
 * Structural subset of Semiotic's `StackedBarChartProps<MeterRow>`. Declared locally
 * so this package does not depend on `semiotic`. Spread it into `<StackedBarChart>`.
 */
export interface SemioticMeterProps {
  data: MeterRow[]
  categoryAccessor: 'category'
  stackBy: 'group'
  valueAccessor: 'value'
  colorBy: 'group'
  colorScheme: Record<string, string>
  orientation: 'horizontal'
  valueExtent: [number, number]
  barPadding: number
  showGrid: boolean
  showCategoryTicks: boolean
  showLegend: boolean
  enableHover: boolean
  title?: string
  description?: string
  summary?: string
  responsiveWidth?: boolean
  width?: number
  height?: number
}

export interface MeterSummaryMeta {
  /** Primary label (simple meter group name). */
  label: string
  /** Value (simple meter value or sum of proportional segments). */
  datasetsTotal: number
  /** Scale maximum. */
  total: number
  /** Rounded percentage (`0..100`). */
  percentage: number
  /** Matched status for the current total, if `statusRanges` was provided. */
  status?: SemioticMeterStatus
  /** Alert colour for the matched status, if any. */
  statusColor?: string
  /** Unit suffix. */
  unit: string
  /** Legend swatches for proportional meters (excludes the unfilled track segment). */
  legend: Array<{ group: string; color: string; value: number }>
}

/** Derive header/status/legend metadata shared between the preset and wrapper. */
export function resolveMeterMeta(
  data: ChartTabularData,
  opts: SemioticMeterPresetOptions = {},
): MeterSummaryMeta {
  const themeKey = opts.themeKey ?? 'white'
  const proportional = opts.proportional ?? false
  const rows = data.filter((d) => typeof d.value === 'number')
  const datasetsTotal = proportional
    ? rows.reduce((s, d) => s + (d.value as number), 0)
    : ((rows[0]?.value as number) ?? 0)
  const total = opts.total ?? (proportional ? datasetsTotal : 100)
  const percentage = total > 0 ? Math.round((datasetsTotal / total) * 100) : 0

  const matched = opts.statusRanges?.find(
    (r) => datasetsTotal >= r.range[0] && datasetsTotal < r.range[1],
  )
  const status = matched?.status
  const statusColor = status ? STATUS_COLORS[status] : undefined

  const palette = pickColors(Math.max(rows.length, 1), colorSchemeFor(themeKey))
  const legend = proportional
    ? rows.map((r, i) => ({
        group: r.group,
        color: palette[i],
        value: r.value as number,
      }))
    : []

  return {
    label: rows[0]?.group ?? '',
    datasetsTotal,
    total,
    percentage,
    status,
    statusColor,
    unit: opts.unit ?? '',
    legend,
  }
}

/**
 * Semiotic counterpart of `createMeterOptions` — a horizontal progress bar
 * built on Semiotic's `StackedBarChart` (`semiotic/ordinal`).
 *
 * Includes a remainder track segment (`METER_TRACK_GROUP`) colored with the
 * active Carbon theme's `borderSubtle01` token so the full `0..total` bar
 * renders consistently across light and dark themes.
 */
export function createMeterProps(
  data: ChartTabularData,
  opts: SemioticMeterPresetOptions = {},
): SemioticMeterProps {
  const themeKey = opts.themeKey ?? 'white'
  const proportional = opts.proportional ?? false
  const rows = data.filter((d) => typeof d.value === 'number')
  const meta = resolveMeterMeta(data, opts)
  const usedRows: MeterRow[] = (proportional ? rows : rows.slice(0, 1)).map((r) => ({
    category: '',
    group: r.group,
    value: r.value as number,
  }))

  const colorScheme: Record<string, string> = {}
  if (proportional) {
    for (const item of meta.legend) colorScheme[item.group] = item.color
  } else if (usedRows[0]) {
    colorScheme[usedRows[0].group] =
      opts.barColor ?? meta.statusColor ?? pickColors(1, colorSchemeFor(themeKey))[0]
  }

  const remaining = Math.max(0, meta.total - meta.datasetsTotal)
  const chartRows: MeterRow[] =
    remaining > 0
      ? [...usedRows, { category: '', group: METER_TRACK_GROUP, value: remaining }]
      : usedRows
  colorScheme[METER_TRACK_GROUP] = tokens[themeKey].borderSubtle01

  return {
    data: chartRows,
    categoryAccessor: 'category',
    stackBy: 'group',
    valueAccessor: 'value',
    colorBy: 'group',
    colorScheme,
    orientation: 'horizontal',
    valueExtent: [0, meta.total],
    barPadding: 0,
    showGrid: false,
    showCategoryTicks: false,
    showLegend: false,
    enableHover: true,
    ...(opts.title !== undefined ? { title: opts.title } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined ? { height: opts.height } : {}),
  }
}
