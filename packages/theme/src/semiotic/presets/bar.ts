import { pickColors, type ChartTabularData } from '../../transform'
import type { ThemeKey } from '../../tokens'
import { colorSchemeFor } from '../themes'
import type {
  SemioticLegendInteraction,
  SemioticLegendPosition,
  SemioticThresholdDef,
} from '../types'

export type { SemioticThresholdDef } from '../types'

export interface BarPresetOptions {
  title?: string
  /** Category axis label. */
  xLabel?: string
  /** Value axis label. */
  yLabel?: string
  horizontal?: boolean
  /** Restrict visible value domain: [min, max]. */
  yDomain?: [number, number]
  /** Value-axis threshold lines. */
  thresholds?: SemioticThresholdDef[]
  /** Custom formatter for value ticks and tooltip values. */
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
  /** Legend position. Default `'bottom'`. */
  legendPosition?: SemioticLegendPosition
  /** Legend interaction mode ('isolate', 'highlight', 'none'). Default `'none'` for simple bar. */
  legendInteraction?: SemioticLegendInteraction
}

export interface BarRow {
  group: string
  value: number
}

/**
 * Structural subset of Semiotic's `BarChartProps<BarRow>`. Declared locally so
 * this package does not depend on `semiotic`. Spread it into `<BarChart>`.
 */
export interface SemioticBarProps {
  data: BarRow[]
  categoryAccessor: 'group'
  valueAccessor: 'value'
  colorBy: 'group'
  colorScheme: Record<string, string>
  orientation: 'vertical' | 'horizontal'
  title?: string
  categoryLabel?: string
  valueLabel?: string
  valueFormat: (v: number | string) => string
  showLegend: boolean
  legendPosition: SemioticLegendPosition
  legendInteraction: SemioticLegendInteraction
  enableHover: boolean
  valueExtent?: [number, number]
  annotations?: Array<Record<string, unknown>>
  description?: string
  summary?: string
  /** Follow the parent container's width. Set unless an explicit `width` was given. */
  responsiveWidth?: boolean
  width?: number
  height?: number
}

/**
 * Keeps rows with a scalar numeric value. `null` rows are dropped (no bar for
 * missing data). Floating `[base, end]` tuples are not supported yet: they are
 * dropped with a warning rather than silently.
 */
function toBarRows(data: ChartTabularData): BarRow[] {
  const floating = data.filter((d) => Array.isArray(d.value))
  if (floating.length > 0) {
    console.warn(
      `createBarProps: ${floating.length} floating [base, end] row(s) are not supported by the Semiotic bar preset and were dropped.`,
    )
  }
  return data.flatMap((d) =>
    typeof d.value === 'number' ? [{ group: d.group, value: d.value }] : [],
  )
}

/**
 * Semiotic counterpart of `createBarOptions` — **simple bar charts only**.
 * Takes Carbon flat `{ group, value }` rows (one bar per group) and returns
 * props for Semiotic's `BarChart`.
 *
 * Grouped and stacked data (rows with a `key` or `date` field) need Semiotic's
 * `GroupedBarChart` / `StackedBarChart`, which this preset does not target yet.
 * Such rows would collapse into duplicate categories, so they throw instead.
 *
 * @throws if any row has a `key` or `date` field.
 *
 * @example
 * <BarChart {...createBarProps(rows, { title: 'Simple bar' })} />
 */
export function createBarProps(
  data: ChartTabularData,
  opts: BarPresetOptions = {},
): SemioticBarProps {
  if (data.some((d) => d.key !== undefined || d.date !== undefined)) {
    throw new Error(
      'createBarProps supports simple bar data only ({ group, value } rows). ' +
        'Rows with `key` or `date` (grouped or stacked bars) are not supported by the Semiotic bar preset yet.',
    )
  }
  const allRows = toBarRows(data)
  const allGroups = [...new Set(allRows.map((r) => r.group))]
  const palette = pickColors(allGroups.length, colorSchemeFor(opts.themeKey ?? 'white'))
  const colorScheme: Record<string, string> = Object.fromEntries(
    allGroups.map((g, i) => [g, opts.colors?.[g] ?? palette[i]]),
  )

  const valueFormat =
    opts.valueFormatter ??
    ((v: number | string) => (typeof v === 'number' ? v.toLocaleString() : String(v)))

  const annotations = opts.thresholds?.map((t) => ({
    type: opts.horizontal ? 'x-threshold' : 'y-threshold',
    value: t.value,
    label: t.label,
  }))

  return {
    data: allRows,
    categoryAccessor: 'group',
    valueAccessor: 'value',
    colorBy: 'group',
    colorScheme,
    orientation: opts.horizontal ? 'horizontal' : 'vertical',
    title: opts.title,
    categoryLabel: opts.xLabel,
    valueLabel: opts.yLabel,
    valueFormat,
    showLegend: true,
    legendPosition: opts.legendPosition ?? 'bottom',
    legendInteraction: opts.legendInteraction ?? 'none',
    enableHover: true,
    ...(opts.yDomain ? { valueExtent: opts.yDomain } : {}),
    ...(annotations && annotations.length > 0 ? { annotations } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
  }
}
