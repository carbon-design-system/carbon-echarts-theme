import type { EChartsOption } from 'echarts'
import { createLineOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesDataRotatedTicks as data } from '../../datasets/line'

export const option: EChartsOption = createLineOptions(data, {
  timeSeries: true,
  axisLabelRotate: -45,
})
