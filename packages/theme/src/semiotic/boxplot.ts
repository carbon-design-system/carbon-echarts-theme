import { pickColors, type ChartTabularData } from '../presets/_transform'
import type { ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'

export interface BoxplotPresetOptions {
  title?: string
  /** Render as a horizontal boxplot. Default `false`. */
  horizontal?: boolean
  /** Custom formatter for value ticks and tooltip values. */
  valueFormatter?: (v: number | string) => string
  /** Screen reader description for accessibility (aria-label). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Colour of every box. Default: the first Carbon categorical colour. */
  color?: string
  /** Carbon theme key — selects the light or dark palette. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
}

export interface BoxplotRow {
  group: string
  value: number
}

/**
 * Structural subset of Semiotic's `BoxPlotProps<BoxplotRow>`. Declared locally so
 * this package does not depend on `semiotic`. Spread it into `<BoxPlot>`.
 */
export interface SemioticBoxplotProps {
  data: BoxplotRow[]
  categoryAccessor: 'group'
  valueAccessor: 'value'
  orientation: 'vertical' | 'horizontal'
  color: string
  valueFormat: (v: number | string) => string
  showOutliers: boolean
  showLegend: boolean
  enableHover: boolean
  showGrid: boolean
  /** Carbon's value axis starts at 0. */
  valueExtent: [number]
  /** Thin boxes, as in Carbon Charts. */
  categoryPadding: number
  frameProps: {
    /** Category order: Semiotic would otherwise sort by value. */
    oSort: (a: string, b: string) => number
    /** Light fill with a solid outline, as in Carbon Charts. */
    summaryStyle: () => {
      fill: string
      fillOpacity: number
      stroke: string
      strokeWidth: number
    }
  }
  title?: string
  description?: string
  summary?: string
  /** Follow the parent container's width. Set unless an explicit `width` was given. */
  responsiveWidth?: boolean
  width?: number
  height?: number
}

/**
 * Semiotic counterpart of `createBoxplotOptions` — a boxplot.
 * Takes the same Carbon flat `{ group, value }` rows (one row per observation) and returns
 * props for Semiotic's `BoxPlot`, which computes the five-number summary and the outliers.
 *
 * @example
 * <BoxPlot {...createBoxplotProps(rows, { title: 'Vertical box plot' })} />
 */
export function createBoxplotProps(
  data: ChartTabularData,
  opts: BoxplotPresetOptions = {},
): SemioticBoxplotProps {
  const rows = data.flatMap((d) =>
    typeof d.value === 'number' ? [{ group: d.group, value: d.value }] : [],
  )

  const valueFormat =
    opts.valueFormatter ??
    ((v: number | string) => (typeof v === 'number' ? v.toLocaleString() : String(v)))

  // Carbon lists categories in data order, bottom-up when horizontal.
  const order = [...new Set(rows.map((r) => r.group))]
  if (opts.horizontal) order.reverse()

  const color = opts.color ?? pickColors(1, colorSchemeFor(opts.themeKey ?? 'white'))[0]!

  return {
    data: rows,
    categoryAccessor: 'group',
    valueAccessor: 'value',
    orientation: opts.horizontal ? 'horizontal' : 'vertical',
    color,
    valueFormat,
    showOutliers: true,
    showLegend: false,
    enableHover: true,
    showGrid: true,
    valueExtent: [0],
    categoryPadding: 60,
    frameProps: {
      oSort: (a, b) => order.indexOf(a) - order.indexOf(b),
      summaryStyle: () => ({ fill: color, fillOpacity: 0.3, stroke: color, strokeWidth: 1 }),
    },
    ...(opts.title !== undefined ? { title: opts.title } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
  }
}
