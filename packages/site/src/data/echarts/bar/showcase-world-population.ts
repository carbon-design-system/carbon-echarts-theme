import type { EChartsOption } from 'echarts'
import { pickColors } from '@carbon/echarts-theme/presets'

// Inspired by the Apache ECharts gallery: https://echarts.apache.org/examples/en/editor.html?c=bar-y-category
// Each bar is its own category, so the colours are set per item. pickColors() keeps them in sync
// with the theme palette.
const regions = [
  'Northern Africa',
  'Southern Africa',
  'Central America',
  'Eastern Europe',
  'Southeast Asia',
  'Western Europe',
  'South America',
  'North America',
  'East Asia',
  'South Asia',
]
const population = [254, 198, 175, 292, 688, 197, 438, 502, 1673, 2027]
const palette = pickColors(population.length)

export const option: EChartsOption = {
  title: { text: 'Population by World Region (millions)', left: 'center', top: 8 },
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    formatter: (params: unknown) => {
      const p = (params as Array<{ name: string; value: number }>)[0]
      return `${p.name}<br/><strong>${p.value.toLocaleString()}M</strong>`
    },
  },
  grid: { top: 48, bottom: 24, left: 8, right: 40, containLabel: true },
  xAxis: { type: 'value', name: 'Population (M)', nameLocation: 'middle', nameGap: 32 },
  yAxis: {
    type: 'category',
    data: regions,
    axisLabel: { width: 130, overflow: 'truncate' as const },
  },
  series: [
    {
      name: 'Population',
      type: 'bar',
      data: population.map((v, i) => ({ value: v, itemStyle: { color: palette[i] } })),
      label: { show: true, position: 'right', formatter: '{c}M', fontSize: 11 },
      barMaxWidth: 28,
    },
  ],
}
