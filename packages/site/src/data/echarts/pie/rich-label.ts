import type { EChartsOption } from 'echarts'
import { gray60 } from '@carbon/colors'
import { pickColors } from '@carbon/echarts-theme/presets'

// Inspired by the official Apache ECharts gallery: https://echarts.apache.org/examples/en/editor.html?c=pie-labelLine-adjust
// 5 slices. The top-level colour array comes from pickColors(5), with no per-item overrides.
export const option: EChartsOption = {
  title: { text: 'Website Traffic Sources', left: 'center', top: 8 },
  tooltip: { trigger: 'item', formatter: '{b}<br/>{c} visits ({d}%)' },
  legend: { bottom: 0 },
  color: pickColors(5),
  series: [
    {
      name: 'Traffic',
      type: 'pie',
      radius: '55%',
      center: ['50%', '48%'],
      startAngle: 90,
      avoidLabelOverlap: true,
      itemStyle: { borderRadius: 6, borderWidth: 2, borderColor: 'transparent' },
      label: {
        show: true,
        formatter: (params: unknown) => {
          const p = params as { name: string; value: number; percent: number }
          return `{name|${p.name}}\n{value|${p.value.toLocaleString()}}{unit| visits}`
        },
        rich: {
          name: { fontSize: 12, fontWeight: 'bold', lineHeight: 18 },
          value: { fontSize: 14, fontWeight: 600, lineHeight: 20 },
          unit: { fontSize: 10, lineHeight: 20, color: gray60 },
        },
      },
      labelLine: { show: true, length: 16, length2: 24, smooth: true },
      data: [
        { value: 1048, name: 'Search Engine' },
        { value: 735, name: 'Direct' },
        { value: 580, name: 'Email' },
        { value: 484, name: 'Union Ads' },
        { value: 300, name: 'Video Ads' },
      ],
    },
  ],
}
