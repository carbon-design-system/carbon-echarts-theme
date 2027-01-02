import type { EChartsOption } from 'echarts'
import { white, black } from '@carbon/colors'
import { pickColors } from '@carbon/echarts-theme/presets'

// Inspired by the official Apache ECharts gallery: https://echarts.apache.org/examples/en/editor.html?c=pie-nest
// Two pie series on different radii need two colour arrays: inner ring 5 slices, outer ring 7 slices.
// The outer ring sets colours per item because ECharts rotates the top-level colour array per
// series, not per item within a series.
const innerColors = pickColors(5)
const outerColors = pickColors(7)

export const option: EChartsOption = {
  title: { text: 'Traffic Source — Channel & Sub-source', left: 'center', top: 8 },
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0, type: 'scroll' },
  series: [
    {
      name: 'Channel (inner)',
      type: 'pie',
      radius: ['18%', '40%'],
      center: ['50%', '48%'],
      // Inner labels sit inside the slice; a black pill keeps them legible on any fill colour.
      label: {
        show: true,
        position: 'inner',
        fontSize: 10,
        color: white,
        backgroundColor: black,
        borderRadius: 2,
        padding: [2, 4],
        formatter: '{b}: {d}%',
      },
      labelLine: { show: false },
      color: innerColors,
      data: [
        { value: 335, name: 'Direct' },
        { value: 310, name: 'Email' },
        { value: 274, name: 'Union Ads' },
        { value: 235, name: 'Video Ads' },
        { value: 400, name: 'Search Engine' },
      ],
    },
    {
      name: 'Source (outer)',
      type: 'pie',
      radius: ['46%', '62%'],
      center: ['50%', '48%'],
      avoidLabelOverlap: true,
      label: {
        show: true,
        fontSize: 11,
        color: white,
        backgroundColor: black,
        borderRadius: 2,
        padding: [2, 4],
        formatter: '{b}: {d}%',
      },
      labelLine: { show: true },
      data: [
        { value: 335, name: 'Direct', itemStyle: { color: outerColors[0] } },
        { value: 310, name: 'Email', itemStyle: { color: outerColors[1] } },
        { value: 234, name: 'Union Ads', itemStyle: { color: outerColors[2] } },
        { value: 40, name: 'Youtube', itemStyle: { color: outerColors[3] } },
        { value: 135, name: 'Baidu', itemStyle: { color: outerColors[4] } },
        { value: 147, name: 'Google', itemStyle: { color: outerColors[5] } },
        { value: 118, name: 'Bing', itemStyle: { color: outerColors[6] } },
      ],
    },
  ],
}
