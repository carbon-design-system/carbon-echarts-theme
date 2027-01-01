import { pickColors, type ChartTabularData } from '../presets/_transform'
import { makeTruncateFormatter } from '../presets/bar'
import type { ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'
import type { SemioticLegendInteraction } from './line'

export interface SemioticThresholdDef {
  /** Value at which to draw the threshold line */
  value: number
  /** Optional label text */
  label?: string
}

/** Which Semiotic bar component draws the chart. Read by the site wrapper. */
export type SemioticBarKind = 'simple' | 'grouped' | 'stacked'

export interface BarPresetOptions {
  title?: string
  /** Category axis label. */
  xLabel?: string
  /** Value axis label. */
  yLabel?: string
  horizontal?: boolean
  /**
   * Bar variant. `'simple'` (default) is `BarChart`, `'grouped'` is `GroupedBarChart` and
   * `'stacked'` is `StackedBarChart`. The `create*Props` functions ignore it; the site wrapper
   * uses it to choose the preset and the component.
   */
  kind?: SemioticBarKind
  /**
   * Floating bars: each row's `value` is a `[base, end]` tuple. Read by `createFloatingBarProps`
   * (the site wrapper picks that preset when this is set).
   */
  floating?: boolean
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
  legendPosition?: 'bottom' | 'top' | 'left' | 'right'
  /**
   * Legend interaction mode ('isolate', 'highlight', 'none'). Default `'none'` for simple bars
   * and `'isolate'` for grouped and stacked bars.
   */
  legendInteraction?: SemioticLegendInteraction
  /**
   * BCP 47 locale code (Carbon `locale.code`). Formats date category labels and value ticks.
   * Without it, date labels read "Jan 1", "2", "3" like Carbon's default.
   */
  locale?: string
  /**
   * Shorten category labels to roughly this many pixels of text, keeping the start and end
   * (Carbon `axes.*.truncation`). Same budget as the ECharts preset's `truncateLabels`.
   */
  truncateLabels?: number
  /** Show Semiotic's loading skeleton in place of the chart (Carbon `data: { loading: true }`). */
  loading?: boolean
}

export interface BarRow {
  group: string
  value: number
  /** Category label. Only set when it differs from `group` (a `key` or `date` axis). */
  category?: string
}

/** A piece of a floating bar: the invisible offset (`'base'`) or the visible span (`'bar'`). */
export interface FloatingBarRow {
  group: string
  category: string
  segment: 'base' | 'bar'
  value: number
}

type BarLegendPosition = 'bottom' | 'top' | 'left' | 'right'

/** Props shared by every Semiotic bar component. */
interface SemioticBarBaseProps {
  colorBy: 'group'
  colorScheme: Record<string, string>
  orientation: 'vertical' | 'horizontal'
  title?: string
  categoryLabel?: string
  valueLabel?: string
  valueFormat: (v: number | string) => string
  categoryFormat?: (label: string) => string
  showLegend: boolean
  legendPosition: BarLegendPosition
  legendInteraction: SemioticLegendInteraction
  enableHover: boolean
  valueExtent?: [number, number]
  annotations?: Array<Record<string, unknown>>
  description?: string
  summary?: string
  loading?: boolean
  /** Follow the parent container's width. Set unless an explicit `width` was given. */
  responsiveWidth?: boolean
  width?: number
  height?: number
}

/**
 * Structural subset of Semiotic's `BarChartProps<BarRow>`. Declared locally so
 * this package does not depend on `semiotic`. Spread it into `<BarChart>`.
 */
export interface SemioticBarProps extends SemioticBarBaseProps {
  data: BarRow[]
  /** `'group'` for a discrete simple bar, `'category'` when the axis is a `key` or `date`. */
  categoryAccessor: 'group' | 'category'
  valueAccessor: 'value'
}

/** Structural subset of Semiotic's `GroupedBarChartProps<BarRow>`. Spread it into `<GroupedBarChart>`. */
export interface SemioticGroupedBarProps extends SemioticBarBaseProps {
  data: BarRow[]
  categoryAccessor: 'category'
  groupBy: 'group'
  valueAccessor: 'value'
}

/** Structural subset of Semiotic's `StackedBarChartProps<BarRow>`. Spread it into `<StackedBarChart>`. */
export interface SemioticStackedBarProps extends SemioticBarBaseProps {
  data: BarRow[]
  categoryAccessor: 'category'
  stackBy: 'group'
  valueAccessor: 'value'
}

/**
 * Floating bars drawn as a stacked bar whose first segment (`base`) is transparent, the same
 * technique the ECharts preset uses. Spread it into `<StackedBarChart>`.
 */
export interface SemioticFloatingBarProps extends SemioticBarBaseProps {
  data: FloatingBarRow[]
  categoryAccessor: 'category'
  stackBy: 'segment'
  valueAccessor: 'value'
  styleRules: Array<{
    when: { field: 'segment'; eq: 'base' }
    style: { fill: string; stroke: string }
  }>
}

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/

/** Label for a date category: "Jan 1", "2", "3" like Carbon, or `month day` in a given locale. */
function dateLabelFormatter(locale?: string): (value: string) => string {
  return (value) => {
    const dateOnly = DATE_ONLY.exec(value)
    // Parse YYYY-MM-DD as local midnight so the day does not shift with the time zone.
    const date = dateOnly
      ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
      : new Date(value)
    if (isNaN(date.getTime())) return value
    if (!dateOnly) {
      // A timestamp: the date alone would repeat on every bar, so show the time of day.
      const options: Intl.DateTimeFormatOptions & { fractionalSecondDigits?: 1 | 2 | 3 } = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        ...(date.getMilliseconds() !== 0 ? { fractionalSecondDigits: 3 } : {}),
      }
      return date.toLocaleTimeString(locale, options)
    }
    if (locale)
      return new Intl.DateTimeFormat(locale, { month: 'long', day: 'numeric' }).format(date)
    const day = date.getDate()
    return day === 1 ? `${date.toLocaleString('en-US', { month: 'short' })} ${day}` : String(day)
  }
}

/** Which row field is the category axis. Mirrors the ECharts preset: `date`, then `key`, then `group`. */
function categoryField(data: ChartTabularData): 'date' | 'key' | 'group' {
  if (data.some((d) => d['date'] !== undefined)) return 'date'
  if (data.some((d) => d['key'] !== undefined)) return 'key'
  return 'group'
}

function categoryOf(d: ChartTabularData[number], field: 'date' | 'key' | 'group'): string {
  const raw = d[field]
  return raw instanceof Date ? raw.toISOString() : String(raw ?? d.group)
}

/** Scalar numeric rows (`null` gaps and floating `[base, end]` tuples are dropped). */
function numericRows(data: ChartTabularData): ChartTabularData {
  return data.filter((d) => typeof d.value === 'number')
}

function buildShared(
  allGroups: string[],
  field: 'date' | 'key' | 'group',
  opts: BarPresetOptions,
  defaultInteraction: SemioticLegendInteraction,
): SemioticBarBaseProps {
  const palette = pickColors(allGroups.length, colorSchemeFor(opts.themeKey ?? 'white'))
  const colorScheme: Record<string, string> = Object.fromEntries(
    allGroups.map((g, i) => [g, opts.colors?.[g] ?? palette[i]]),
  )

  const valueFormat =
    opts.valueFormatter ??
    ((v: number | string) => (typeof v === 'number' ? v.toLocaleString(opts.locale) : String(v)))

  const annotations = opts.thresholds?.map((t) => ({
    type: opts.horizontal ? 'x-threshold' : 'y-threshold',
    value: t.value,
    label: t.label,
  }))

  const categoryFormat =
    field === 'date'
      ? dateLabelFormatter(opts.locale)
      : opts.truncateLabels
        ? makeTruncateFormatter(opts.truncateLabels)
        : undefined

  return {
    colorBy: 'group',
    colorScheme,
    orientation: opts.horizontal ? 'horizontal' : 'vertical',
    title: opts.title,
    categoryLabel: opts.xLabel,
    valueLabel: opts.yLabel,
    valueFormat,
    ...(categoryFormat ? { categoryFormat } : {}),
    showLegend: true,
    legendPosition: opts.legendPosition ?? 'bottom',
    legendInteraction: opts.legendInteraction ?? defaultInteraction,
    enableHover: true,
    ...(opts.yDomain ? { valueExtent: opts.yDomain } : {}),
    ...(annotations && annotations.length > 0 ? { annotations } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    ...(opts.loading ? { loading: true } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
  }
}

/**
 * Semiotic counterpart of `createBarOptions` — a simple bar chart.
 * Takes the same Carbon flat `{ group, value }` rows (optionally with a `date`) and returns
 * props for Semiotic's `BarChart`.
 *
 * @example
 * <BarChart {...createBarProps(rows, { title: 'Simple bar' })} />
 */
export function createBarProps(
  data: ChartTabularData,
  opts: BarPresetOptions = {},
): SemioticBarProps {
  const rows = numericRows(data)
  const field = categoryField(rows)
  const allGroups = [...new Set(rows.map((r) => r.group))]
  return {
    ...buildShared(allGroups, field, opts, 'none'),
    data: rows.map((d) => ({
      group: d.group,
      value: d.value as number,
      ...(field === 'group' ? {} : { category: categoryOf(d, field) }),
    })),
    categoryAccessor: field === 'group' ? 'group' : 'category',
    valueAccessor: 'value',
  }
}

/** Rows for a grouped or stacked bar: one per (group, category) with the category label resolved. */
function categorizedRows(data: ChartTabularData): {
  rows: BarRow[]
  groups: string[]
  field: 'date' | 'key' | 'group'
} {
  const numeric = numericRows(data)
  const field = categoryField(numeric)
  return {
    rows: numeric.map((d) => ({
      group: d.group,
      value: d.value as number,
      category: categoryOf(d, field),
    })),
    groups: [...new Set(numeric.map((d) => d.group))],
    field,
  }
}

/**
 * Semiotic counterpart of `createGroupedBarOptions` — side-by-side bars per category.
 * Takes Carbon `{ group, key | date, value }` rows and returns props for `GroupedBarChart`.
 */
export function createGroupedBarProps(
  data: ChartTabularData,
  opts: BarPresetOptions = {},
): SemioticGroupedBarProps {
  const { rows, groups, field } = categorizedRows(data)
  return {
    ...buildShared(groups, field, opts, 'isolate'),
    data: rows,
    categoryAccessor: 'category',
    groupBy: 'group',
    valueAccessor: 'value',
  }
}

/**
 * Semiotic counterpart of `createStackedBarOptions` — one stacked bar per category.
 * Takes Carbon `{ group, key | date, value }` rows and returns props for `StackedBarChart`.
 * Negative values stack below the axis (divergent).
 */
export function createStackedBarProps(
  data: ChartTabularData,
  opts: BarPresetOptions = {},
): SemioticStackedBarProps {
  const { rows, groups, field } = categorizedRows(data)
  return {
    ...buildShared(groups, field, opts, 'isolate'),
    data: rows,
    categoryAccessor: 'category',
    stackBy: 'group',
    valueAccessor: 'value',
  }
}

/**
 * Semiotic counterpart of `createFloatingBarOptions`. Rows carry `value: [base, end]`; each
 * becomes a transparent `base` segment plus a visible `bar` segment of `end - base`.
 */
export function createFloatingBarProps(
  data: ChartTabularData,
  opts: BarPresetOptions = {},
): SemioticFloatingBarProps {
  const tuples = data.filter(
    (d): d is typeof d & { value: number[] } => Array.isArray(d.value) && d.value.length === 2,
  )
  const field = categoryField(tuples)
  const groups = [...new Set(tuples.map((d) => d.group))]
  return {
    ...buildShared(groups, field, opts, 'none'),
    data: tuples.flatMap((d) => {
      const category = categoryOf(d, field)
      const [base, end] = d.value
      return [
        { group: d.group, category, segment: 'base' as const, value: base },
        { group: d.group, category, segment: 'bar' as const, value: end - base },
      ]
    }),
    categoryAccessor: 'category',
    stackBy: 'segment',
    valueAccessor: 'value',
    styleRules: [
      {
        when: { field: 'segment', eq: 'base' },
        style: { fill: 'transparent', stroke: 'transparent' },
      },
    ],
  }
}
