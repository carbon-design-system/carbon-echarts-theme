import type { TableData } from './types'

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
