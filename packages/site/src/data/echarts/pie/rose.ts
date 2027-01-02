import type { EChartsOption } from 'echarts'
import { pickColors } from '@carbon/echarts-theme/presets'

// Inspired by the official Apache ECharts gallery: https://echarts.apache.org/examples/en/editor.html?c=pie-roseType
// 8 slices. The top-level colour array comes from pickColors(8), so the theme drives every slice colour.
export const option: EChartsOption = {
  title: { text: 'Department Resource Allocation', left: 'center', top: 8 },
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0, type: 'scroll' },
  color: pickColors(8),
  series: [
    {
      name: 'Resources',
      type: 'pie',
      radius: ['15%', '70%'],
      center: ['50%', '48%'],
      roseType: 'area',
      avoidLabelOverlap: true,
      itemStyle: { borderRadius: 4 },
      label: { show: true, formatter: '{b}\n{d}%', fontSize: 11 },
      labelLine: { show: true, length: 8, length2: 4 },
      data: [
        { value: 40, name: 'Analytics' },
        { value: 38, name: 'Marketing' },
        { value: 32, name: 'Product' },
        { value: 30, name: 'Engineering' },
        { value: 28, name: 'Design' },
        { value: 24, name: 'Finance' },
        { value: 22, name: 'Legal' },
        { value: 18, name: 'Operations' },
      ],
    },
  ],
}
