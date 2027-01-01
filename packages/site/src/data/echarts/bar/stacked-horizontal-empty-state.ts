import type { EChartsOption } from 'echarts'

// ECharts has no built-in empty state; this renders a centred message in place of the chart.
export const option: EChartsOption = {
  title: { text: 'No data available', left: 'center', top: 'middle' },
}
