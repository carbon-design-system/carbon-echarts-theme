import type { EChartsOption } from 'echarts'
import { pickColors, type ChartTabularData } from './_transform'

const GRID = { top: 48, bottom: 56, left: 48, right: 24, containLabel: true } as const

// ── Boxplot preset ────────────────────────────────────────────────────────────

export interface BoxplotPresetOptions {
  /** Chart title text */
  title?: string
  /** Render as horizontal boxplot (default: false) */
  horizontal?: boolean
  /** Palette used for the outlier markers (default: 'light') */
  colorScheme?: 'light' | 'dark'
}

type BoxplotStats = [number, number, number, number, number] // min, Q1, median, Q3, max

/** Linear-interpolated quantile of an ascending array, as Carbon Charts computes it (d3 `quantile`). */
function quantile(sorted: number[], p: number): number {
  const i = (sorted.length - 1) * p
  const lo = Math.floor(i)
  const hi = Math.ceil(i)
  return sorted[lo]! + (sorted[hi]! - sorted[lo]!) * (i - lo)
}

/**
 * Five-number summary plus outliers, as Carbon Charts computes them: whiskers reach the furthest
 * values within 1.5 × IQR of the quartiles, anything beyond is an outlier.
 */
function computeBoxStats(values: number[]): { stats: BoxplotStats; outliers: number[] } {
  const sorted = [...values].sort((a, b) => a - b)
  const q1 = quantile(sorted, 0.25)
  const median = quantile(sorted, 0.5)
  const q3 = quantile(sorted, 0.75)
  const fence = (q3 - q1) * 1.5
  const inside = sorted.filter((v) => v >= q1 - fence && v <= q3 + fence)
  const outliers = sorted.filter((v) => v < q1 - fence || v > q3 + fence)
  return {
    stats: [inside[0] ?? q1, q1, median, q3, inside[inside.length - 1] ?? q3],
    outliers,
  }
}

/**
 * Build an ECharts option object for boxplot charts.
 *
 * Carbon Charts `BoxplotChart` equivalent.
 *
 * Data format: multiple rows with the same `group` containing raw values.
 * Stats (min, Q1, median, Q3, max) are computed automatically; values beyond
 * 1.5 × IQR are drawn as outlier markers.
 */
export function createBoxplotOptions(
  data: ChartTabularData,
  opts: BoxplotPresetOptions = {},
): EChartsOption {
  const { title, horizontal = false, colorScheme = 'light' } = opts

  // Collect all values per group
  const groupMap = new Map<string, number[]>()
  for (const d of data) {
    if (!groupMap.has(d.group)) groupMap.set(d.group, [])
    groupMap.get(d.group)!.push(d.value as number)
  }

  const categories = [...groupMap.keys()]
  const boxes = categories.map((g) => computeBoxStats(groupMap.get(g)!))
  const boxData = boxes.map((b) => b.stats)
  // Outliers as [categoryIndex, value]; `encode` puts the value on the value axis.
  const outlierData = boxes.flatMap((b, i) => b.outliers.map((v) => [i, v]))
  const outlierColor = pickColors(1, colorScheme)[0]!

  return {
    ...(title ? { title: { text: title } } : {}),
    tooltip: { trigger: 'item' },
    grid: GRID,
    ...(horizontal
      ? {
          xAxis: { type: 'value' },
          yAxis: { type: 'category', data: categories },
        }
      : {
          xAxis: { type: 'category', data: categories },
          yAxis: { type: 'value' },
        }),
    series: [
      {
        type: 'boxplot',
        data: boxData,
      },
      ...(outlierData.length > 0
        ? [
            {
              type: 'scatter' as const,
              name: 'Outliers',
              data: outlierData,
              encode: horizontal ? { x: 1, y: 0 } : { x: 0, y: 1 },
              itemStyle: { color: `${outlierColor}33`, borderColor: outlierColor, borderWidth: 1 },
            },
          ]
        : []),
    ],
  }
}
