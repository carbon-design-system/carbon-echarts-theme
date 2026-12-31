import { pickColors, type ChartTabularData } from '../presets/_transform'
import type { ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'
import type { SemioticLegendInteraction } from './line'

export interface BubblePresetOptions {
  title?: string
  /** Horizontal axis label. */
  xLabel?: string
  /** Vertical axis label. */
  yLabel?: string
  /** Explicit time-series mode. Dates (`Date` or ISO strings) are also detected automatically. */
  timeSeries?: boolean
  /**
   * Name of the field that sizes the bubbles (Carbon `bubble.radiusMapsTo`). Default `'size'`.
   * Rows without a numeric value there are sized by their `value`.
   */
  sizeField?: string
  /**
   * Dual discrete axes: both axes are categorical. x = `xField` (default `'key'`),
   * y = `yField` (default `'product'`), size = `sizeField`.
   */
  dualDiscrete?: {
    xField?: string
    yField?: string
  }
  /** Screen reader description for accessibility (aria-label). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Min and max bubble radius in pixels. Default `[3, 25]`, Carbon's range for a 400px chart. */
  sizeRange?: [number, number]
  /** Bubble fill opacity. Default `0.3`. */
  bubbleOpacity?: number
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

export interface BubbleRow {
  group: string
  /** Horizontal position. A category index on discrete axes. */
  x: number | Date
  /** Vertical position. A category index when the y axis is discrete. */
  y: number
  /** Bubble size. */
  size: number
  /**
   * The row's Carbon `value`: the y value, or the bubble size when both axes are discrete.
   * The toolbar's table view reads it.
   */
  value: number
  /** Original category label(s) for discrete axes. `"<x> / <y>"` when both axes are discrete. */
  category?: string
}

/**
 * Structural subset of Semiotic's `BubbleChartProps<BubbleRow>`. Declared locally so this
 * package does not depend on `semiotic`. Spread it into `<BubbleChart>`.
 */
export interface SemioticBubbleProps {
  data: BubbleRow[]
  xAccessor: 'x'
  yAccessor: 'y'
  sizeBy: 'size'
  sizeRange: [number, number]
  colorBy: 'group'
  colorScheme: Record<string, string>
  title?: string
  xLabel?: string
  yLabel?: string
  xFormat?: (d: number | Date | string) => string
  yFormat?: (d: number | Date | string) => string
  xExtent?: [number, number]
  yExtent?: [number, number]
  description?: string
  summary?: string
  bubbleOpacity: number
  /** Outlines each bubble in its group colour. */
  styleRules: Array<{
    when: true
    style: (d: Record<string, unknown>) => { stroke: string; strokeWidth: number }
  }>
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
    xScaleType?: 'linear' | 'log' | 'time'
    axes?: Array<{
      orient: 'bottom' | 'top' | 'left' | 'right'
      ticks?: number
      tickValues?: number[]
      [key: string]: unknown
    }>
    [key: string]: unknown
  }
}

const isDateLike = (v: unknown): boolean =>
  v instanceof Date || (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v))

/**
 * Widens `[min, max]` by 8% on each side so bubbles centred on the extreme values are not clipped
 * by the plot edge (Carbon pads its axes the same way).
 */
const padExtent = (values: number[]): [number, number] => {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pad = (max - min) * 0.08 || 1
  return [min - pad, max + pad]
}

/** The bubble size of a row: `sizeField` when numeric, otherwise `value`. */
const sizeOf = (d: ChartTabularData[number], sizeField: string): number | undefined => {
  const size = d[sizeField]
  if (typeof size === 'number') return size
  return typeof d.value === 'number' ? d.value : undefined
}

/**
 * Semiotic counterpart of `createBubbleOptions`. Takes the same Carbon rows and returns props
 * for Semiotic's `BubbleChart`.
 *
 * Rows without a numeric `value` are dropped (Carbon draws no bubble for them). BubbleChart has
 * no discrete axis, so categories are mapped to coordinate indices `0..N-1` and formatted back
 * to their labels. Dates use a time scale.
 *
 * @example
 * <BubbleChart {...createBubbleProps(rows, { sizeField: 'surplus' })} />
 */
export function createBubbleProps(
  data: ChartTabularData,
  opts: BubblePresetOptions = {},
): SemioticBubbleProps {
  const sizeField = opts.sizeField ?? 'size'
  const allGroups = [...new Set(data.map((d) => d.group))]
  const palette = pickColors(allGroups.length, colorSchemeFor(opts.themeKey ?? 'white'))
  const colorScheme: Record<string, string> = Object.fromEntries(
    allGroups.map((g, i) => [g, opts.colors?.[g] ?? palette[i]]),
  )

  let rows: BubbleRow[]
  let xFormat: SemioticBubbleProps['xFormat']
  let yFormat: SemioticBubbleProps['yFormat']
  let xExtent: [number, number] | undefined
  let yExtent: [number, number] | undefined
  let frameProps: SemioticBubbleProps['frameProps'] | undefined

  const indexAxis = (categories: string[], orient: 'bottom' | 'left') => ({
    orient,
    ticks: categories.length,
    tickValues: categories.map((_, i) => i),
  })

  if (opts.dualDiscrete) {
    const xField = opts.dualDiscrete.xField ?? 'key'
    const yField = opts.dualDiscrete.yField ?? 'product'
    const xCategories = [...new Set(data.map((d) => String(d[xField] ?? '')))]
    const yCategories = [...new Set(data.map((d) => String(d[yField] ?? '')))]
    rows = data.map((d) => {
      const xCat = String(d[xField] ?? '')
      const yCat = String(d[yField] ?? '')
      const size = typeof d[sizeField] === 'number' ? (d[sizeField] as number) : 0
      return {
        group: d.group,
        x: xCategories.indexOf(xCat),
        y: yCategories.indexOf(yCat),
        size,
        value: size,
        category: `${xCat} / ${yCat}`,
      }
    })
    xFormat = (v) => xCategories[Math.round(Number(v))] ?? String(v)
    yFormat = (v) => yCategories[Math.round(Number(v))] ?? String(v)
    // Half a step of padding keeps the first and last category's bubbles inside the plot.
    xExtent = [-0.5, xCategories.length - 0.5]
    yExtent = [-0.5, yCategories.length - 0.5]
    frameProps = {
      axes: [indexAxis(xCategories, 'bottom'), indexAxis(yCategories, 'left')],
    }
  } else {
    const valued = data.flatMap((d) => {
      const size = sizeOf(d, sizeField)
      const rawX = d.date ?? d.key ?? (d as Record<string, unknown>).x
      if (typeof d.value !== 'number' || size === undefined) return []
      if (rawX === undefined || rawX === null) return []
      return [{ group: d.group, rawX: rawX as string | number | Date, value: d.value, size }]
    })
    const isTime = opts.timeSeries || valued.some((r) => isDateLike(r.rawX))
    const isCategorical =
      !isTime && valued.some((r) => typeof r.rawX === 'string' && Number.isNaN(Number(r.rawX)))

    if (isCategorical) {
      const categories = [...new Set(valued.map((r) => String(r.rawX)))]
      rows = valued.map((r) => ({
        group: r.group,
        x: categories.indexOf(String(r.rawX)),
        y: r.value,
        size: r.size,
        value: r.value,
        category: String(r.rawX),
      }))
      xFormat = (v) => categories[Math.round(Number(v))] ?? String(v)
      xExtent = [-0.5, categories.length - 0.5]
      if (rows.length > 0) yExtent = padExtent(rows.map((r) => r.y))
      frameProps = { axes: [indexAxis(categories, 'bottom'), { orient: 'left' }] }
    } else {
      rows = valued.map((r) => ({
        group: r.group,
        x: isTime ? new Date(r.rawX) : Number(r.rawX),
        y: r.value,
        size: r.size,
        value: r.value,
      }))
      if (isTime) frameProps = { xScaleType: 'time' }
      if (rows.length > 0) {
        xExtent = padExtent(rows.map((r) => Number(r.x)))
        yExtent = padExtent(rows.map((r) => r.y))
      }
    }
  }

  return {
    data: rows,
    xAccessor: 'x',
    yAccessor: 'y',
    sizeBy: 'size',
    sizeRange: opts.sizeRange ?? [3, 25],
    colorBy: 'group',
    colorScheme,
    title: opts.title,
    xLabel: opts.xLabel,
    yLabel: opts.yLabel,
    ...(xFormat ? { xFormat } : {}),
    ...(yFormat ? { yFormat } : {}),
    ...(xExtent ? { xExtent } : {}),
    ...(yExtent ? { yExtent } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    bubbleOpacity: opts.bubbleOpacity ?? 0.3,
    showGrid: true,
    showLegend: opts.showLegend ?? allGroups.length > 1,
    legendPosition: opts.legendPosition ?? 'bottom',
    legendInteraction: opts.legendInteraction ?? 'isolate',
    enableHover: true,
    ...(opts.loading ? { loading: true } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
    // Carbon draws each bubble as a translucent fill with a solid outline in the group colour.
    styleRules: [
      {
        when: true,
        style: (d) => ({ stroke: colorScheme[String(d.group)], strokeWidth: 1 }),
      },
    ],
    ...(frameProps ? { frameProps } : {}),
  }
}
