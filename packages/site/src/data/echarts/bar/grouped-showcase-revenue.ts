import type { EChartsOption } from 'echarts'

// Inspired by the Apache ECharts gallery: https://echarts.apache.org/examples/en/editor.html?c=bar-negative
// Three named series; the theme colour list assigns each its palette colour.
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const profit = [200, 170, 57, 140, 166, 222, 133, 108, 168, 102, 93, 172]
const expense = [-120, -132, -101, -134, -90, -230, -210, -182, -125, -83, -110, -190]
const income = [320, 302, 341, 374, 390, 450, 410, 390, 450, 355, 402, 382]

export const option: EChartsOption = {
  title: { text: 'Monthly Revenue Breakdown', left: 'center', top: 8 },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: { data: ['Income', 'Profit', 'Expenses'], bottom: 0 },
  grid: { top: 56, bottom: 56, left: 16, right: 16, containLabel: true },
  xAxis: { type: 'category', data: months },
  yAxis: {
    type: 'value',
    name: 'USD (K)',
    nameLocation: 'middle',
    nameGap: 44,
    nameRotate: 90,
    splitLine: { lineStyle: { type: 'dashed' } },
  },
  series: [
    { name: 'Income', type: 'bar', data: income, barMaxWidth: 20 },
    { name: 'Profit', type: 'bar', data: profit, barMaxWidth: 20 },
    { name: 'Expenses', type: 'bar', data: expense, barMaxWidth: 20 },
  ],
}
