import type { EChartsOption } from 'echarts'
import { createStackedAreaOptions } from '@carbon/echarts-theme/presets'
import { stackedAreaToolbarData as data } from '../../datasets/area'

// Carbon Charts' `zoomBar.top` maps to an ECharts dataZoom slider.
export const option: EChartsOption = createStackedAreaOptions(data, {
  timeSeries: true,
  dataZoom: true,
})
