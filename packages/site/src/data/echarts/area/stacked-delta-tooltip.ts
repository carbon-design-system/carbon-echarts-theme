import type { EChartsOption } from 'echarts'
import { createStackedAreaOptions } from '@carbon/echarts-theme/presets'
import { stackedAreaDeltaData as data } from '../../datasets/area'

const base = createStackedAreaOptions(data, { timeSeries: true, smooth: true })

interface TooltipItem {
  axisValue: string
  marker: string
  seriesName: string
  value: number
}

// Carbon Charts' `tooltip.showTotal` + `customTotalCalculation`: the total row shows the
// difference between the largest and smallest value at the hovered date.
export const option: EChartsOption = {
  ...base,
  tooltip: {
    ...(base.tooltip as object),
    formatter: (params: unknown) => {
      const items = params as TooltipItem[]
      if (!items.length) return ''
      const date = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(items[0].axisValue))
      const values = items.map((item) => item.value)
      const delta = Math.max(...values) - Math.min(...values)
      const rows = items.map((item) => `${item.marker} ${item.seriesName}: ${item.value}`)
      return [`<b>${date}</b>`, ...rows, `<b>Delta: ${delta}</b>`].join('<br/>')
    },
  },
}
