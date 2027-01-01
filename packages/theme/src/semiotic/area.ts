import { pickColors, type ChartTabularData } from '../presets/_transform'
import type { ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'
import type { SemioticCurve, SemioticLegendInteraction } from './line'

/** Vertical highlighted region on the x axis (Carbon `axes.bottom.highlights`). */
export interface SemioticAreaHighlight {
  start: string | Date
  end: string | Date
  label?: string
}

export interface AreaPresetOptions {
  title?: string
  /** Category or time axis label. */
  xLabel?: string
  /** Value axis label. */
  yLabel?: string
  /** Curve interpolation type. Default `'linear'`. */
  curve?: SemioticCurve
  /** Explicit time-series mode. */
  timeSeries?: boolean
  /** Fill opacity. Default `0.4`. */
  areaOpacity?: number
  /** Line stroke width. Default `2`. */
  lineWidth?: number
  /** Show point markers along the line. Default `true`. */
  showPoints?: boolean
  /** Point radius when `showPoints` is true. Default `3`. */
  pointRadius?: number
  /** Show legend for multi-series charts. Default `true` when groups > 1. */
  showLegend?: boolean
  /** Legend position. Default `'bottom'`. */
  legendPosition?: 'bottom' | 'top' | 'left' | 'right'
  /** Legend interaction mode ('isolate', 'highlight', 'none'). Default `'isolate'`. */
  legendInteraction?: SemioticLegendInteraction
  /** Per-group colour overrides `{ [group]: colour }`. Unlisted groups use the Carbon palette. */
  colors?: Record<string, string>
  /** Carbon theme key — selects the light or dark palette. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
  /** Show Semiotic's loading skeleton in place of the chart (Carbon `data: { loading: true }`). */
  loading?: boolean
  /**
   * Bounded area: fill between each row's `min` and `max` and draw the value as a line
   * (Carbon `bounds: { lowerBoundMapsTo: 'min', upperBoundMapsTo: 'max' }`).
   */
  bounds?: boolean
  /** Vertical highlighted regions on the x axis. */
  highlights?: SemioticAreaHighlight[]
  /** Minimal chart: no axes, grid, legend or points, gradient fill (Carbon sparkline). */
  sparkline?: boolean
  /** Add a brushable overview under the chart (Carbon's zoom bar). Read by `createMinimapAreaProps`. */
  zoomBar?: boolean
  /** Stacked areas only: normalise each x to 100%. Read by `createStackedAreaProps`. */
  percentage?: boolean
}

export interface AreaRow {
  group: string
  x: number | Date | string
  value: number
  /** Original category label for discrete category axes */
  category?: string
  /** Lower bound (`min` field of the Carbon row) */
  lower?: number
  /** Upper bound (`max` field of the Carbon row) */
  upper?: number
}

interface SemioticAreaBase {
  data: AreaRow[]
  xAccessor: 'x'
  yAccessor: 'value'
  colorBy: 'group'
  colorScheme: Record<string, string>
  title?: string
  xLabel?: string
  yLabel?: string
  xScaleType?: 'time'
  xFormat?: (d: number | Date | string) => string
  yFormat?: (d: number | Date | string) => string
  xExtent?: [number, number]
  annotations?: Array<Record<string, unknown>>
  curve: SemioticCurve
  areaOpacity: number
  lineWidth: number
  showPoints: boolean
  pointRadius: number
  showGrid: boolean
  showAxes?: boolean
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

/**
 * Structural subset of Semiotic's `AreaChartProps<AreaRow>`. Declared locally
 * so this package does not depend on `semiotic`. Spread it into `<AreaChart>`.
 */
export interface SemioticAreaProps extends SemioticAreaBase {
  areaBy: 'group'
  showLine?: boolean
  gradientFill?: boolean
  band?: { y0Accessor: 'lower'; y1Accessor: 'upper' }
}

/** Structural subset of Semiotic's `StackedAreaChartProps<AreaRow>`. Spread it into `<StackedAreaChart>`. */
export interface SemioticStackedAreaProps extends SemioticAreaBase {
  areaBy: 'group'
  normalize?: boolean
}

/**
 * Structural subset of Semiotic's `MinimapChartProps`: line props with the area fill switched on,
 * plus the overview configuration. The minimap chart has no legend interaction mode.
 */
export interface SemioticMinimapAreaProps extends Omit<SemioticAreaBase, 'legendInteraction'> {
  lineBy: 'group'
  fillArea: boolean
  minimap: { height: number }
}

interface BuiltRows {
  rows: AreaRow[]
  groups: string[]
  colorScheme: Record<string, string>
  isTime: boolean
  isCategorical: boolean
  xFormat?: (d: number | Date | string) => string
  xExtent?: [number, number]
  frameProps?: SemioticAreaBase['frameProps']
}

/** Converts Carbon tabular rows `{ group, key/date, value, min?, max? }` to Semiotic area rows. */
function buildRows(data: ChartTabularData, opts: AreaPresetOptions, stacked: boolean): BuiltRows {
  const raw = data.flatMap((d) => {
    if (typeof d.value !== 'number') return []
    const xVal =
      d.date !== undefined
        ? d.date
        : d.key !== undefined
          ? d.key
          : (d as unknown as Record<string, unknown>).x
    if (xVal === undefined || xVal === null) return []
    return [
      {
        group: d.group,
        rawX: xVal as string | number | Date,
        value: d.value,
        lower: typeof d.min === 'number' ? d.min : undefined,
        upper: typeof d.max === 'number' ? d.max : undefined,
      },
    ]
  })
  const groups = [...new Set(raw.map((r) => r.group))]
  const palette = pickColors(groups.length, colorSchemeFor(opts.themeKey ?? 'white'))
  const colorScheme: Record<string, string> = Object.fromEntries(
    groups.map((g, i) => [g, opts.colors?.[g] ?? palette[i]]),
  )

  const isTime =
    Boolean(opts.timeSeries) ||
    raw.some(
      (r) =>
        r.rawX instanceof Date || (typeof r.rawX === 'string' && /^\d{4}-\d{2}-\d{2}/.test(r.rawX)),
    )
  const isCategorical =
    !isTime && raw.some((r) => typeof r.rawX === 'string' && Number.isNaN(Number(r.rawX)))

  let rows: AreaRow[]
  let xFormat: BuiltRows['xFormat']
  let xExtent: BuiltRows['xExtent']
  let frameProps: BuiltRows['frameProps']

  if (isCategorical) {
    const categories = [...new Set(raw.map((r) => String(r.rawX)))]
    const catMap = new Map(categories.map((c, i) => [c, i]))
    rows = raw.map((r) => ({
      group: r.group,
      x: catMap.get(String(r.rawX)) ?? 0,
      value: r.value,
      category: String(r.rawX),
    }))
    xFormat = (v) => categories[Math.round(Number(v))] ?? String(v)
    xExtent = [0, categories.length - 1]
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
    rows = raw.map((r) => ({
      group: r.group,
      x: isTime ? new Date(r.rawX) : r.rawX,
      value: r.value,
      ...(r.lower !== undefined ? { lower: r.lower } : {}),
      ...(r.upper !== undefined ? { upper: r.upper } : {}),
    }))
  }

  rows.sort((a, b) => Number(a.x) - Number(b.x))

  if (stacked) {
    // Carbon Charts stacks absent values as 0: every group gets a row at every x.
    const xs = [...new Map(rows.map((r) => [Number(r.x), r.x])).entries()]
      .sort(([a], [b]) => a - b)
      .map(([, x]) => x)
    const byKey = new Map(rows.map((r) => [`${r.group}|${Number(r.x)}`, r]))
    rows = groups.flatMap((group) =>
      xs.map((x) => byKey.get(`${group}|${Number(x)}`) ?? { group, x, value: 0 }),
    )
  }

  return { rows, groups, colorScheme, isTime, isCategorical, xFormat, xExtent, frameProps }
}

function highlightAnnotations(highlights: SemioticAreaHighlight[] | undefined) {
  return highlights?.map((h) => ({
    type: 'x-band',
    x0: new Date(h.start),
    x1: new Date(h.end),
    label: h.label,
    fill: '#ff8389',
    fillOpacity: 0.15,
    layer: 'under',
  }))
}

function baseProps(
  built: BuiltRows,
  opts: AreaPresetOptions,
): Omit<SemioticAreaBase, 'data' | 'colorBy' | 'yAccessor' | 'xAccessor'> {
  const annotations = highlightAnnotations(opts.highlights)
  const sparkline = Boolean(opts.sparkline)
  return {
    colorScheme: built.colorScheme,
    title: opts.title,
    xLabel: opts.xLabel,
    yLabel: opts.yLabel,
    ...(built.isTime ? { xScaleType: 'time' as const } : {}),
    ...(built.xFormat ? { xFormat: built.xFormat } : {}),
    ...(built.xExtent ? { xExtent: built.xExtent } : {}),
    ...(annotations && annotations.length > 0 ? { annotations } : {}),
    curve: opts.curve ?? 'linear',
    areaOpacity: opts.areaOpacity ?? 0.4,
    lineWidth: opts.lineWidth ?? 2,
    showPoints: sparkline ? false : (opts.showPoints ?? true),
    pointRadius: opts.pointRadius ?? 3,
    showGrid: !sparkline,
    ...(sparkline ? { showAxes: false } : {}),
    showLegend: sparkline ? false : (opts.showLegend ?? built.groups.length > 1),
    legendPosition: opts.legendPosition ?? 'bottom',
    legendInteraction: opts.legendInteraction ?? 'isolate',
    enableHover: true,
    ...(opts.loading ? { loading: true } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
    ...(built.frameProps ? { frameProps: built.frameProps } : {}),
  }
}

/**
 * Semiotic counterpart of `createAreaOptions` — overlapping area chart.
 * Takes the same Carbon flat `{ group, key/date, value }` rows and returns props
 * for Semiotic's `AreaChart`.
 *
 * Discrete category axes map categories to coordinate indices `0..N-1`, as the line preset does.
 *
 * @example
 * <AreaChart {...createAreaProps(rows, { timeSeries: true })} />
 */
export function createAreaProps(
  data: ChartTabularData,
  opts: AreaPresetOptions = {},
): SemioticAreaProps {
  const built = buildRows(data, opts, false)
  return {
    data: built.rows,
    xAccessor: 'x',
    yAccessor: 'value',
    areaBy: 'group',
    colorBy: 'group',
    ...baseProps(built, opts),
    ...(opts.sparkline ? { gradientFill: true } : {}),
    // Bounded area: the band between min and max is the fill; the value is drawn as a line.
    ...(opts.bounds
      ? { band: { y0Accessor: 'lower' as const, y1Accessor: 'upper' as const }, areaOpacity: 0 }
      : {}),
  }
}

/**
 * Semiotic counterpart of `createStackedAreaOptions`, for Semiotic's `StackedAreaChart`.
 * Groups missing at an x are padded with 0, as Carbon Charts and the ECharts preset do.
 * `percentage` normalises every x to 100%.
 */
export function createStackedAreaProps(
  data: ChartTabularData,
  opts: AreaPresetOptions = {},
): SemioticStackedAreaProps {
  const built = buildRows(data, opts, true)
  return {
    data: built.rows,
    xAccessor: 'x',
    yAccessor: 'value',
    areaBy: 'group',
    colorBy: 'group',
    ...baseProps(built, opts),
    ...(opts.percentage
      ? {
          normalize: true,
          yFormat: (d: number | Date | string) => `${Math.round(Number(d) * 100)}%`,
        }
      : {}),
  }
}

/**
 * Area chart with a brushable overview below it — the Semiotic counterpart of Carbon's zoom bar.
 * Spread the result into Semiotic's `MinimapChart`.
 */
export function createMinimapAreaProps(
  data: ChartTabularData,
  opts: AreaPresetOptions = {},
): SemioticMinimapAreaProps {
  const built = buildRows(data, opts, false)
  const { legendInteraction: _legendInteraction, annotations, ...base } = baseProps(built, opts)
  void _legendInteraction
  // MinimapChart has no `annotations` or `band` props; they go through its frame instead.
  const frameProps = {
    ...base.frameProps,
    ...(annotations ? { annotations } : {}),
    ...(opts.bounds ? { band: { y0Accessor: 'lower', y1Accessor: 'upper' } } : {}),
  }
  return {
    data: built.rows,
    xAccessor: 'x',
    yAccessor: 'value',
    lineBy: 'group',
    colorBy: 'group',
    ...base,
    ...(Object.keys(frameProps).length > 0 ? { frameProps } : {}),
    // Bounded: the band is the fill; the value is only a line.
    fillArea: !opts.bounds,
    minimap: { height: 60 },
  }
}
