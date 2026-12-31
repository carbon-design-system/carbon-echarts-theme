import type { TableData } from './types'

/** Linear-interpolated quantile of an ascending array (d3 `quantile`, as Carbon Charts uses). */
function quantile(sorted: number[], p: number): number {
  const i = (sorted.length - 1) * p
  const lo = Math.floor(i)
  const hi = Math.ceil(i)
  return sorted[lo]! + (sorted[hi]! - sorted[lo]!) * (i - lo)
}

export interface TableFromDataOptions {
  xLabel?: string
  yLabel?: string
}

/**
 * Builds standard TableData from raw/flat chart dataset or preset rows.
 * This provides an engine-neutral table builder for any SVG or declarative
 * charting library (Semiotic, Plot, etc.) without requiring per-chart-type
 * table builder helpers in the theme package.
 */
export function buildTableFromData(
  data: unknown[] | null | undefined,
  type?: string,
  options?: TableFromDataOptions,
): TableData | null {
  if (!data || !Array.isArray(data) || data.length === 0) return null

  const chartType = (type ?? '').toLowerCase()
  const rawRows = data as Array<Record<string, unknown>>
  const first = rawRows[0] || {}

  // 1. Pie / Donut / Gauge / Meter / WordCloud
  if (['pie', 'donut', 'gauge', 'meter', 'wordcloud'].includes(chartType)) {
    return {
      headers: [
        { key: 'group', header: options?.xLabel || 'Group' },
        { key: 'value', header: options?.yLabel || 'Value' },
      ],
      rows: rawRows.map((r, i) => ({
        id: String(i),
        group: r.group ?? r.name ?? '',
        value: r.value,
      })),
    }
  }

  // 2. Heatmap
  if (chartType === 'heatmap') {
    return {
      headers: [
        { key: 'group', header: options?.yLabel || 'Group / Y' },
        { key: 'key', header: options?.xLabel || 'Key / X' },
        { key: 'value', header: 'Value' },
      ],
      rows: rawRows.map((r, i) => ({
        id: String(i),
        group: r.group ?? '',
        key: r.key ?? '',
        value: r.value,
      })),
    }
  }

  // 2b. Boxplot: raw observations per group, summarised as in Carbon Charts' table
  //     (quartiles by linear interpolation, whiskers/outliers at 1.5 × IQR).
  if (chartType === 'boxplot') {
    const byGroup = new Map<string, number[]>()
    for (const r of rawRows) {
      if (typeof r.value !== 'number') continue
      const group = String(r.group ?? '')
      byGroup.set(group, [...(byGroup.get(group) ?? []), r.value])
    }
    return {
      headers: [
        { key: 'group', header: 'Group' },
        { key: 'minimum', header: 'Minimum' },
        { key: 'q1', header: 'Q1' },
        { key: 'median', header: 'Median' },
        { key: 'q3', header: 'Q3' },
        { key: 'maximum', header: 'Maximum' },
        { key: 'iqr', header: 'IQR' },
        { key: 'outliers', header: 'Outlier(s)' },
      ],
      rows: [...byGroup].map(([group, values], i) => {
        const sorted = [...values].sort((a, b) => a - b)
        const q1 = quantile(sorted, 0.25)
        const median = quantile(sorted, 0.5)
        const q3 = quantile(sorted, 0.75)
        const fence = (q3 - q1) * 1.5
        const inside = sorted.filter((v) => v >= q1 - fence && v <= q3 + fence)
        const outliers = sorted.filter((v) => v < q1 - fence || v > q3 + fence)
        return {
          id: String(i),
          group,
          minimum: inside[0] ?? q1,
          q1,
          median,
          q3,
          maximum: inside[inside.length - 1] ?? q3,
          iqr: q3 - q1,
          outliers: outliers.length ? outliers.join(', ') : '\u2013',
        }
      }),
    }
  }

  // 3. Simple Bar / Bar
  if (
    chartType === 'bar' ||
    chartType === 'simple-bar' ||
    chartType === 'lollipop' ||
    chartType === 'histogram'
  ) {
    const hasKeyOrDate = rawRows.some((r) => r.key !== undefined || r.date !== undefined)
    if (!hasKeyOrDate) {
      return {
        headers: [
          { key: 'group', header: 'Group' },
          { key: 'x-value', header: options?.xLabel || 'x-value' },
          { key: 'y-value', header: options?.yLabel || 'y-value' },
        ],
        rows: rawRows.map((r, i) => ({
          id: String(i),
          group: String(r.group ?? ''),
          'x-value': String(r.group ?? ''),
          'y-value': r.value,
        })),
      }
    }
  }

  // 4. Line / Area / Time-series / Multi-series Category or Coordinates
  if (
    chartType === 'line' ||
    chartType === 'area' ||
    chartType === 'stacked-area' ||
    chartType === 'time-series' ||
    chartType === 'scatter' ||
    chartType === 'bubble' ||
    rawRows.some(
      (r) =>
        r.group !== undefined &&
        (r.key !== undefined ||
          r.date !== undefined ||
          r.category !== undefined ||
          r.x !== undefined),
    )
  ) {
    const hasDate = rawRows.some((r) => r.date !== undefined || r.x instanceof Date)
    const xHeader = options?.xLabel || (hasDate ? 'Date' : 'Key')
    const yHeader = options?.yLabel || 'Value'

    return {
      headers: [
        { key: 'group', header: 'Group' },
        { key: 'x', header: xHeader },
        { key: 'value', header: yHeader },
      ],
      rows: rawRows.map((r, i) => {
        let xVal: unknown = r.category
        if (xVal === undefined) {
          if (r.date instanceof Date) {
            xVal = r.date.toISOString()
          } else if (r.date !== undefined) {
            xVal = String(r.date)
          } else if (r.key !== undefined) {
            xVal = String(r.key)
          } else if (r.x !== undefined) {
            xVal = r.x instanceof Date ? r.x.toISOString() : String(r.x)
          } else {
            xVal = String(r.group ?? '')
          }
        }
        return {
          id: String(i),
          group: String(r.group ?? ''),
          x: xVal,
          value: r.value,
        }
      }),
    }
  }

  // 5. Generic Fallback for arbitrary tabular array of objects
  const colKeys = Object.keys(first).filter((k) => k !== 'id')
  if (colKeys.length > 0) {
    return {
      headers: colKeys.map((k) => ({
        key: k,
        header: k.charAt(0).toUpperCase() + k.slice(1),
      })),
      rows: rawRows.map((r, i) => ({
        id: String(i),
        ...r,
      })),
    }
  }

  return null
}
