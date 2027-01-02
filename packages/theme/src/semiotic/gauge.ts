import { alertColors } from '../palettes'
import { pickColors, type ChartTabularData } from '../presets/_transform'
import { tokens, type ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'

export type SemioticGaugeType = 'semi' | 'full'
export type SemioticGaugeStatus = 'danger' | 'warning' | 'success'

export interface SemioticGaugePresetOptions {
  /** Chart title text (and accessible name). */
  title?: string
  /** Minimum scale value. Default `0`. */
  min?: number
  /** Maximum scale value. Default `100`. */
  max?: number
  /** Unit/suffix shown on the center value and delta readout (e.g. `'%'`). */
  unit?: string
  /** `'semi'` (180° arc, default) or `'full'` (360° full circle). */
  type?: SemioticGaugeType
  /**
   * Status for the delta indicator: `'danger'` (red), `'warning'` (orange), or `'success'` (green).
   * Matches Carbon Charts `GaugeChart`: the arc keeps the first categorical colour (or `customColor`);
   * `status` colours the delta indicator only.
   */
  status?: SemioticGaugeStatus
  /** Custom colour override for the progress arc. */
  customColor?: string
  /**
   * Delta value (e.g. `-13.37`) shown beneath the main value label.
   * When omitted, `createGaugeProps` extracts it from a `{ group: 'delta', value }` row if present.
   */
  delta?: number
  /** Screen reader description for accessibility (`aria-label`). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Carbon theme key — selects the light or dark palette and track colour. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
}

/**
 * Structural subset of Semiotic's `GaugeChartProps`. Declared locally so this
 * package does not depend on `semiotic`. Spread it into `<GaugeChart>`.
 */
export interface SemioticGaugeProps {
  value: number
  min: number
  max: number
  sweep: number
  arcWidth: number
  color: string
  backgroundColor: string
  fillZones: boolean
  showNeedle: boolean
  showScaleLabels: boolean
  valueFormat: (value: number) => string
  title?: string
  description?: string
  summary?: string
  enableHover: boolean
  responsiveWidth?: boolean
  width?: number
  height?: number
}

export interface GaugeDeltaReadout {
  /** Formatted delta magnitude text (e.g. `'13.37%'`). */
  text: string
  /** Triangle glyph: `'▼'` for negative, `'▲'` for non-negative. */
  triangle: '▼' | '▲'
  /** Carbon alert palette colour (or `textSecondary` when no `status` is given). */
  color: string
}

/** Extract the numeric gauge value from Carbon flat rows (`group === 'value'`, else first row). */
export function extractGaugeValue(data: ChartTabularData): number {
  const row = data.find((d) => d.group === 'value') ?? data[0]
  return typeof row?.value === 'number' ? row.value : 0
}

/** Resolve the optional delta indicator readout (triangle, formatted text, Carbon status colour). */
export function resolveGaugeDelta(
  data: ChartTabularData,
  opts: Pick<SemioticGaugePresetOptions, 'delta' | 'status' | 'unit' | 'themeKey'> = {},
): GaugeDeltaReadout | undefined {
  const rawDelta =
    opts.delta !== undefined
      ? opts.delta
      : (() => {
          const row = data.find((d) => d.group === 'delta')
          return typeof row?.value === 'number' ? row.value : undefined
        })()
  if (rawDelta === undefined) return undefined

  const themeKey = opts.themeKey ?? 'white'
  const color =
    opts.status === 'danger'
      ? alertColors[0]
      : opts.status === 'warning'
        ? alertColors[1]
        : opts.status === 'success'
          ? alertColors[3]
          : tokens[themeKey].textSecondary

  const unit = opts.unit ?? ''
  return {
    text: `${Math.abs(rawDelta).toFixed(2)}${unit}`,
    triangle: rawDelta < 0 ? '▼' : '▲',
    color,
  }
}

/**
 * Semiotic counterpart of `createGaugeOptions` — a clean progress-arc gauge.
 * Takes Carbon flat `{ group, value }` rows (`value` + optional `delta`) and
 * returns props for Semiotic's `GaugeChart`.
 *
 * @example
 * <GaugeChart {...createGaugeProps(rows, { unit: '%', type: 'semi', status: 'danger' })} />
 */
export function createGaugeProps(
  data: ChartTabularData,
  opts: SemioticGaugePresetOptions = {},
): SemioticGaugeProps {
  const themeKey = opts.themeKey ?? 'white'
  const type = opts.type ?? 'semi'
  const unit = opts.unit ?? ''
  const value = extractGaugeValue(data)
  const arcColor = opts.customColor ?? pickColors(1, colorSchemeFor(themeKey))[0]

  return {
    value,
    min: opts.min ?? 0,
    max: opts.max ?? 100,
    sweep: type === 'full' ? 360 : 180,
    // Thin progress arc stroke matching Carbon Charts (12 px at typical gauge radius).
    arcWidth: 0.14,
    color: arcColor,
    backgroundColor: tokens[themeKey].borderSubtle01,
    fillZones: true,
    showNeedle: false,
    showScaleLabels: false,
    valueFormat: (v: number) => `${v}${unit}`,
    ...(opts.title !== undefined ? { title: opts.title } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    enableHover: true,
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined ? { height: opts.height } : {}),
  }
}
