import type { ChartTabularData } from '../presets/_transform'
import { createPieProps, toPieRows, type PiePresetOptions, type SemioticPieProps } from './pie'

/** Carbon's donut hole is 3/4 of the outer radius. */
const CARBON_DONUT_HOLE_RATIO = 3 / 4
/** Approximate space Semiotic keeps around a pie inside its frame, in pixels. */
const SEMIOTIC_PIE_MARGIN = 15
/** Vertical space a top or bottom legend takes from the pie, in pixels (measured). */
const SEMIOTIC_LEGEND_BAND = 70

export interface DonutPresetOptions extends PiePresetOptions {
  /**
   * Hole radius in pixels. Default: 3/4 of the outer radius estimated from `height` and the
   * legend position (Carbon's proportion); Semiotic's own default when `height` is not set.
   */
  innerRadius?: number
  /** Sub-label shown under the formatted total in the hole (Carbon `donut.center.label`). */
  centerLabel?: string
}

/**
 * Structural subset of Semiotic's `DonutChartProps<PieRow>`: the pie props plus the hole radius.
 * `centerContent` is a React node, so the theme package leaves it to the caller; see
 * `donutCenterText`.
 */
export type SemioticDonutProps = SemioticPieProps & { innerRadius?: number }

/**
 * Semiotic counterpart of `createDonutOptions` — a donut chart.
 * Takes the same Carbon flat `{ group, value }` rows and returns props for Semiotic's `DonutChart`.
 *
 * @example
 * <DonutChart {...createDonutProps(rows)} centerContent={...} />
 */
export function createDonutProps(
  data: ChartTabularData,
  opts: DonutPresetOptions = {},
): SemioticDonutProps {
  const legendBand =
    opts.showLegend === false || opts.legendPosition === 'left' || opts.legendPosition === 'right'
      ? 0
      : SEMIOTIC_LEGEND_BAND
  const innerRadius =
    opts.innerRadius ??
    (opts.height !== undefined
      ? Math.round(CARBON_DONUT_HOLE_RATIO * ((opts.height - legendBand) / 2 - SEMIOTIC_PIE_MARGIN))
      : undefined)
  return {
    ...createPieProps(data, opts),
    ...(innerRadius !== undefined ? { innerRadius } : {}),
  }
}

/**
 * Text for the donut hole, as Carbon Charts draws it: the formatted total of all slices with
 * `centerLabel` under it. Pass it to Semiotic's `centerContent`.
 */
export function donutCenterText(
  data: ChartTabularData,
  opts: DonutPresetOptions = {},
): { total: string; label?: string } {
  const total = toPieRows(data, opts.valueMapsTo).reduce((sum, r) => sum + r.value, 0)
  return {
    total: new Intl.NumberFormat('en-US').format(total),
    ...(opts.centerLabel ? { label: opts.centerLabel } : {}),
  }
}
