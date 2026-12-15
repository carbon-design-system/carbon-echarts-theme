import { type HeatmapChartOptions, ScaleTypes } from '@carbon/charts'
import type { ChartTypes, Example } from './types'
import { heatmapData, heatmapMissingData, heatmapPositiveNegativeData } from '../datasets/heatmap'

const vanilla = 'HeatmapChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['HeatmapChartComponent', 'ibm-heatmap-chart'],
  vue: `Ccv${vanilla}`,
}

const heatmapOptions: HeatmapChartOptions = {
  title: 'Heatmap',
  axes: {
    bottom: {
      title: 'Letters',
      mapsTo: 'letter',
      scaleType: ScaleTypes.LABELS,
    },
    left: {
      title: 'Months',
      mapsTo: 'month',
      scaleType: ScaleTypes.LABELS,
    },
  },
  heatmap: {
    colorLegend: { title: 'Legend title' },
  },
  height: '400px',
}

const heatmapQuantizeLegendOption: HeatmapChartOptions = {
  title: 'Heatmap (Quantize legend)',
  axes: {
    bottom: {
      title: 'Letters',
      mapsTo: 'letter',
      scaleType: ScaleTypes.LABELS,
    },
    left: {
      title: 'Months',
      mapsTo: 'month',
      scaleType: ScaleTypes.LABELS,
    },
  },
  heatmap: {
    colorLegend: { title: 'Legend title', type: 'quantize' },
  },
  height: '400px',
}

const heatmapPositiveNegativeOptions = Object.assign({}, heatmapOptions, {
  title: 'Heatmap (Divergent)',
  heatmap: {
    colorLegend: { title: 'Legend title', type: 'quantize' },
  },
})

const heatmapDomainOptions: HeatmapChartOptions = {
  title: 'Heatmap (Axis order option)',
  axes: {
    bottom: {
      title: 'Letters',
      mapsTo: 'letter',
      scaleType: ScaleTypes.LABELS,
    },
    left: {
      title: 'Months',
      mapsTo: 'month',
      scaleType: ScaleTypes.LABELS,
      domain: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ],
    },
  },
  heatmap: {
    colorLegend: { title: 'Legend title' },
  },
  height: '400px',
}

const heatmapMissingDataOptions: HeatmapChartOptions = {
  title: 'Heatmap (Missing data)',
  axes: {
    bottom: {
      title: 'Letters',
      mapsTo: 'letter',
      scaleType: ScaleTypes.LABELS,
    },
    left: {
      title: 'Months',
      mapsTo: 'month',
      scaleType: ScaleTypes.LABELS,
    },
  },
  heatmap: {
    colorLegend: { title: 'Legend title' },
  },
  height: '400px',
}

const heatmapCustomColorDomainOptions: HeatmapChartOptions = {
  title: 'Heatmap (Custom color domain)',
  axes: {
    bottom: {
      title: 'Letters',
      mapsTo: 'letter',
      scaleType: ScaleTypes.LABELS,
    },
    left: {
      title: 'Months',
      mapsTo: 'month',
      scaleType: ScaleTypes.LABELS,
    },
  },
  heatmap: {
    colorLegend: { title: 'Score (0, 150)' },
    colorDomain: {
      min: 0,
      max: 150,
    },
  },
  height: '400px',
}

export const examples: Example[] = [
  {
    options: heatmapOptions,
    data: heatmapData,
    tags: ['test'],
  },
  {
    options: heatmapQuantizeLegendOption,
    data: heatmapData,
    tags: ['test'],
  },
  {
    options: heatmapPositiveNegativeOptions,
    data: heatmapPositiveNegativeData,
    tags: ['test'],
  },
  {
    options: heatmapMissingDataOptions,
    data: heatmapMissingData,
    tags: ['test'],
  },
  {
    options: heatmapCustomColorDomainOptions,
    data: heatmapData,
    tags: ['test'],
  },
  {
    options: heatmapDomainOptions,
    data: heatmapData,
    tags: ['test'],
  },
]
