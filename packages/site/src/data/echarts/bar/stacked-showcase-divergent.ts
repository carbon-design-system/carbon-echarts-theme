import type { EChartsOption } from 'echarts'

// Inspired by the Apache ECharts gallery: https://echarts.apache.org/examples/en/editor.html?c=bar-stack
// Five named series; the theme colour list assigns each its palette colour.
const quarters = ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024', 'Q2 2024']
const northAmerica = [120, 132, 101, 134, 90, 230]
const europe = [220, 182, 191, 234, 290, 330]
const asiaPacific = [150, 212, 201, 154, 190, 330]
const southAmerica = [
  [-98, 0],
  [-77, 0],
  [-101, 0],
  [-134, 0],
  [-90, 0],
  [-130, 0],
]
const mea = [
  [-48, 0],
  [-52, 0],
  [-101, 0],
  [-134, 0],
  [-90, 0],
  [-80, 0],
]

export const option: EChartsOption = {
  title: { text: 'Quarterly Sales by Region', left: 'center', top: 8 },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: {
    data: ['North America', 'Europe', 'Asia Pacific', 'South America', 'MEA'],
    bottom: 0,
    type: 'scroll',
  },
  grid: { top: 56, bottom: 56, left: 16, right: 16, containLabel: true },
  xAxis: { type: 'category', data: quarters },
  yAxis: {
    type: 'value',
    name: 'Revenue (M USD)',
    nameLocation: 'middle',
    nameGap: 52,
    nameRotate: 90,
  },
  series: [
    { name: 'North America', type: 'bar', stack: 'positive', data: northAmerica, barMaxWidth: 40 },
    { name: 'Europe', type: 'bar', stack: 'positive', data: europe, barMaxWidth: 40 },
    { name: 'Asia Pacific', type: 'bar', stack: 'positive', data: asiaPacific, barMaxWidth: 40 },
    { name: 'South America', type: 'bar', stack: 'negative', data: southAmerica, barMaxWidth: 40 },
    { name: 'MEA', type: 'bar', stack: 'negative', data: mea, barMaxWidth: 40 },
  ],
}
