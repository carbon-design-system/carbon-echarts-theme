import { pickColors, type ChartTabularData } from '../presets/_transform'
import type { ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'
import type { SemioticLegendInteraction } from './line'

export interface PiePresetOptions {
  title?: string
  /**
   * Field of each row that holds the slice value, instead of `value`
   * (Carbon Charts `pie.valueMapsTo`).
   */
  valueMapsTo?: string
  /** Custom formatter for tooltip values. */
  valueFormatter?: (v: number | string) => string
  /** Screen reader description for accessibility (aria-label). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Per-group colour overrides `{ [group]: colour }`. Unlisted groups use the Carbon palette. */
  colors?: Record<string, string>
  /** Carbon theme key — selects the light or dark palette. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
  /** Angle of the first slice in degrees. `0` is 12 o'clock. Default `0`. */
  startAngle?: number
  /** Show the legend. Default `true`. */
  showLegend?: boolean
  /** Legend position. Default `'bottom'`. */
  legendPosition?: 'bottom' | 'top' | 'left' | 'right'
  /** Legend interaction mode ('isolate', 'highlight', 'none'). Default `'isolate'`. */
  legendInteraction?: SemioticLegendInteraction
  /** Show Semiotic's loading skeleton in place of the chart (Carbon `data: { loading: true }`). */
  loading?: boolean
}

export interface PieRow {
  group: string
  value: number
}

/**
 * Structural subset of Semiotic's `PieChartProps<PieRow>`. Declared locally so
 * this package does not depend on `semiotic`. Spread it into `<PieChart>`.
 */
export interface SemioticPieProps {
  data: PieRow[]
  categoryAccessor: 'group'
  valueAccessor: 'value'
  colorBy: 'group'
  colorScheme: Record<string, string>
  title?: string
  valueFormat?: (v: number | string) => string
  startAngle?: number
  enableHover: boolean
  showLegend: boolean
  legendPosition: 'bottom' | 'top' | 'left' | 'right'
  legendInteraction: SemioticLegendInteraction
  description?: string
  summary?: string
  loading?: boolean
  /** Follow the parent container's width. Set unless an explicit `width` was given. */
  responsiveWidth?: boolean
  width?: number
  height?: number
}

/**
 * Sums the value of each group and sorts the slices largest first, as `createPieOptions` does.
 * Rows without a numeric value are dropped.
 */
export function toPieRows(data: ChartTabularData, valueMapsTo?: string): PieRow[] {
  const totals = new Map<string, number>()
  for (const d of data) {
    const raw = valueMapsTo ? d[valueMapsTo] : Array.isArray(d.value) ? d.value[1] : d.value
    if (typeof raw !== 'number') continue
    totals.set(d.group, (totals.get(d.group) ?? 0) + raw)
  }
  return [...totals.entries()]
    .map(([group, value]) => ({ group, value }))
    .sort((a, b) => b.value - a.value)
}

/**
 * Semiotic counterpart of `createPieOptions` — a pie chart.
 * Takes the same Carbon flat `{ group, value }` rows and returns props for Semiotic's `PieChart`.
 *
 * @example
 * <PieChart {...createPieProps(rows, { title: 'Pie' })} />
 */
export function createPieProps(
  data: ChartTabularData,
  opts: PiePresetOptions = {},
): SemioticPieProps {
  const rows = toPieRows(data, opts.valueMapsTo)
  const palette = pickColors(rows.length, colorSchemeFor(opts.themeKey ?? 'white'))
  const colorScheme: Record<string, string> = Object.fromEntries(
    rows.map((r, i) => [r.group, opts.colors?.[r.group] ?? palette[i]]),
  )

  return {
    data: rows,
    categoryAccessor: 'group',
    valueAccessor: 'value',
    colorBy: 'group',
    colorScheme,
    title: opts.title,
    ...(opts.valueFormatter ? { valueFormat: opts.valueFormatter } : {}),
    ...(opts.startAngle !== undefined ? { startAngle: opts.startAngle } : {}),
    enableHover: true,
    showLegend: opts.showLegend ?? true,
    legendPosition: opts.legendPosition ?? 'bottom',
    legendInteraction: opts.legendInteraction ?? 'isolate',
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    ...(opts.loading ? { loading: true } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
  }
}
