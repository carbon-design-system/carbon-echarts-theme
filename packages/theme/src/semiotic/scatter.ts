import { pickColors, type ChartTabularData } from '../presets/_transform'
import type { ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'
import type { SemioticLegendInteraction } from './line'

export interface ScatterPresetOptions {
  title?: string
  /** Horizontal axis label. */
  xLabel?: string
  /** Vertical axis label. */
  yLabel?: string
  /** Explicit time-series mode. Dates (`Date` or ISO strings) are also detected automatically. */
  timeSeries?: boolean
  /** Screen reader description for accessibility (aria-label). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Point radius. Default `4`. */
  pointRadius?: number
  /** Point opacity. Default `0.8`. */
  pointOpacity?: number
  /** Per-group colour overrides `{ [group]: colour }`. Unlisted groups use the Carbon palette. */
  colors?: Record<string, string>
  /** Carbon theme key — selects the light or dark palette. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
  /** Show the legend. Default `true` when there is more than one group. */
  showLegend?: boolean
  /** Legend position. Default `'bottom'`. */
  legendPosition?: 'bottom' | 'top' | 'left' | 'right'
  /** Legend interaction mode ('isolate', 'highlight', 'none'). Default `'isolate'`. */
  legendInteraction?: SemioticLegendInteraction
  /** Show Semiotic's loading skeleton in place of the chart (Carbon `data: { loading: true }`). */
  loading?: boolean
}

export interface ScatterRow {
  group: string
  x: number | Date | string
  value: number
  /** Original category label for discrete category axes */
  category?: string
}

/**
 * Structural subset of Semiotic's `ScatterplotProps<ScatterRow>`. Declared locally so this
 * package does not depend on `semiotic`. Spread it into `<Scatterplot>`.
 */
export interface SemioticScatterProps {
  data: ScatterRow[]
  xAccessor: 'x'
  yAccessor: 'value'
  colorBy: 'group'
  colorScheme: Record<string, string>
  title?: string
  xLabel?: string
  yLabel?: string
  xScaleType?: 'linear' | 'log' | 'time'
  xFormat?: (d: number | Date | string) => string
  xExtent?: [number, number]
  description?: string
  summary?: string
  pointRadius: number
  pointOpacity: number
  showGrid: boolean
  showLegend: boolean
  legendPosition: 'bottom' | 'top' | 'left' | 'right'
  legendInteraction: SemioticLegendInteraction
  enableHover: boolean
  loading?: boolean
  /** Follow the parent container's width. Set unless an explicit `width` was given. */
  responsiveWidth?: boolean
  width?: number
  height?: number
  frameProps?: {
    axes?: Array<{
      orient: 'bottom' | 'top' | 'left' | 'right'
      ticks?: number
      tickValues?: number[]
      [key: string]: unknown
    }>
    [key: string]: unknown
  }
}

/** Converts Carbon tabular data rows `{ group, key/date, value }` to raw intermediate rows. */
function toRawScatterRows(
  data: ChartTabularData,
): Array<{ group: string; rawX: string | number | Date; value: number }> {
  return data.flatMap((d) => {
    if (typeof d.value !== 'number') return []
    const xVal =
      d.date !== undefined
        ? d.date
        : d.key !== undefined
          ? d.key
          : (d as unknown as Record<string, unknown>).x
    if (xVal === undefined || xVal === null) return []
    return [{ group: d.group, rawX: xVal as string | number | Date, value: d.value }]
  })
}

/**
 * Semiotic counterpart of `createScatterOptions`. Takes the same Carbon flat
 * `{ group, key/date, value }` rows and returns props for Semiotic's `Scatterplot`.
 *
 * Rows without a numeric `value` are dropped (Carbon draws no point for them). For discrete
 * category axes (e.g. `key: 'Qty'`) categories are mapped to coordinate indices `0..N-1` and
 * formatted back to their labels, so Semiotic's continuous XY engine can place the points.
 *
 * @example
 * <Scatterplot {...createScatterProps(rows, { title: 'Scatter' })} />
 */
export function createScatterProps(
  data: ChartTabularData,
  opts: ScatterPresetOptions = {},
): SemioticScatterProps {
  const rawRows = toRawScatterRows(data)
  const allGroups = [...new Set(rawRows.map((r) => r.group))]
  const palette = pickColors(allGroups.length, colorSchemeFor(opts.themeKey ?? 'white'))
  const colorScheme: Record<string, string> = Object.fromEntries(
    allGroups.map((g, i) => [g, opts.colors?.[g] ?? palette[i]]),
  )

  const isTime =
    opts.timeSeries ||
    rawRows.some(
      (r) =>
        r.rawX instanceof Date || (typeof r.rawX === 'string' && /^\d{4}-\d{2}-\d{2}/.test(r.rawX)),
    )

  const isCategorical =
    !isTime && rawRows.some((r) => typeof r.rawX === 'string' && Number.isNaN(Number(r.rawX)))

  let rows: ScatterRow[]
  let xFormat: ((d: number | Date | string) => string) | undefined
  let xExtent: [number, number] | undefined
  let frameProps: SemioticScatterProps['frameProps'] | undefined

  if (isCategorical) {
    const categories = [...new Set(rawRows.map((r) => String(r.rawX)))]
    const catMap = new Map(categories.map((c, i) => [c, i]))
    rows = rawRows.map((r) => ({
      group: r.group,
      x: catMap.get(String(r.rawX)) ?? 0,
      value: r.value,
      category: String(r.rawX),
    }))
    xFormat = (v: number | Date | string) => categories[Math.round(Number(v))] ?? String(v)
    // Half a step of padding on both sides keeps the first and last category's points inside the plot.
    xExtent = [-0.5, categories.length - 0.5]
    frameProps = {
      axes: [
        {
          orient: 'bottom',
          ticks: categories.length,
          tickValues: categories.map((_, i) => i),
        },
        { orient: 'left' },
      ],
    }
  } else {
    rows = rawRows.map((r) => ({
      group: r.group,
      x: typeof r.rawX === 'string' && !isTime ? Number(r.rawX) : r.rawX,
      value: r.value,
    }))
  }

  return {
    data: rows,
    xAccessor: 'x',
    yAccessor: 'value',
    colorBy: 'group',
    colorScheme,
    title: opts.title,
    xLabel: opts.xLabel,
    yLabel: opts.yLabel,
    ...(isTime ? { xScaleType: 'time' as const } : {}),
    ...(xFormat ? { xFormat } : {}),
    ...(xExtent ? { xExtent } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    pointRadius: opts.pointRadius ?? 4,
    pointOpacity: opts.pointOpacity ?? 0.8,
    showGrid: true,
    showLegend: opts.showLegend ?? allGroups.length > 1,
    legendPosition: opts.legendPosition ?? 'bottom',
    legendInteraction: opts.legendInteraction ?? 'isolate',
    enableHover: true,
    ...(opts.loading ? { loading: true } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
    ...(frameProps ? { frameProps } : {}),
  }
}
