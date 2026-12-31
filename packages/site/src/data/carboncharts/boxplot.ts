import { type BoxplotChartOptions, ScaleTypes } from '@carbon/charts'
import type { ChartTypes, Example } from './types'
import { boxplotData as data } from '../datasets/boxplot'

const vanilla = 'BoxplotChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['BoxplotChartComponent', 'ibm-boxplot-chart'],
  vue: `Ccv${vanilla}`,
}

const optionsHorizontal: BoxplotChartOptions = {
  title: 'Horizontal box plot',
  axes: {
    bottom: {
      mapsTo: 'value',
    },
    left: {
      scaleType: ScaleTypes.LABELS,
      mapsTo: 'group',
    },
  },
  height: '400px',
}

const optionsVertical: BoxplotChartOptions = {
  title: 'Vertical box plot',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      scaleType: ScaleTypes.LABELS,
      mapsTo: 'group',
    },
  },
  height: '400px',
}

export const boxplotHorizontalExample: Example = {
  options: optionsHorizontal,
  data,
  tags: ['test'],
}

export const boxplotVerticalExample: Example = {
  options: optionsVertical,
  data,
  tags: ['test'],
}
