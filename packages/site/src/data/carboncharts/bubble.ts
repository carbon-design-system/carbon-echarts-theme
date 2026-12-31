import { type BubbleChartOptions, type ChartTabularData, ScaleTypes } from '@carbon/charts'
import type { ChartTypes, Example } from './types'
import {
  bubbleDoubleLinearData,
  bubbleDiscreteData,
  bubbleTimeSeriesData,
  bubbleDualDiscreteData,
} from '../datasets/bubble'

const vanilla = 'BubbleChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['BubbleChartComponent', 'ibm-bubble-chart'],
  vue: `Ccv${vanilla}`,
}

const bubbleDoubleLinearOptions: BubbleChartOptions = {
  title: 'Bubble (linear)',
  axes: {
    bottom: {
      title: 'No. of employees',
      mapsTo: 'sales',
      includeZero: false,
    },
    left: {
      title: 'Annual sales',
      mapsTo: 'profit',
      includeZero: false,
    },
  },
  bubble: {
    radiusMapsTo: 'surplus',
    radiusLabel: 'Surplus',
  },
  legend: {
    additionalItems: [
      {
        type: 'radius',
        name: 'Surplus',
      },
    ],
  },
  height: '400px',
}

const bubbleAlwaysRulerTooltipOptions: BubbleChartOptions = {
  title: 'Bubble (tooltip.alwaysShowRulerTooltip=true)',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
    },
    left: {
      mapsTo: 'value',
    },
  },
  bubble: {
    radiusMapsTo: 'surplus',
  },
  tooltip: {
    alwaysShowRulerTooltip: true,
  },
  height: '400px',
}

const bubbleDiscreteOptions: BubbleChartOptions = {
  title: 'Bubble (discrete)',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      scaleType: ScaleTypes.LABELS,
      mapsTo: 'key',
    },
    left: {
      mapsTo: 'value',
    },
  },
  bubble: {
    radiusMapsTo: 'surplus',
  },
  height: '400px',
}

const bubbleTimeSeriesOptions: BubbleChartOptions = {
  title: 'Bubble (time series)',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
    },
    left: {
      mapsTo: 'value',
    },
  },
  bubble: {
    radiusMapsTo: 'surplus',
  },
  height: '400px',
}

const bubbleEmptyStateOptions: BubbleChartOptions = {
  title: 'Bubble (empty state)',
  axes: {
    bottom: {
      title: 'No. of employees',
      mapsTo: 'sales',
      includeZero: false,
    },
    left: {
      title: 'Annual sales',
      mapsTo: 'profit',
      includeZero: false,
    },
  },
  bubble: {
    radiusMapsTo: 'surplus',
  },
  height: '400px',
}

const bubbleSkeletonOptions: BubbleChartOptions = {
  title: 'Bubble (skeleton)',
  axes: {
    bottom: {
      title: 'No. of employees',
      mapsTo: 'sales',
      includeZero: false,
    },
    left: {
      title: 'Annual sales',
      mapsTo: 'profit',
      includeZero: false,
    },
  },
  bubble: {
    radiusMapsTo: 'surplus',
  },
  data: {
    loading: true,
  },
  height: '400px',
}

const bubbleDualDiscreteOptions: BubbleChartOptions = {
  title: 'Bubble (dual discrete axes)',
  axes: {
    bottom: {
      title: 'Problems',
      scaleType: ScaleTypes.LABELS,
      mapsTo: 'problem',
    },
    left: {
      scaleType: ScaleTypes.LABELS,
      mapsTo: 'product',
      title: 'Products',
    },
  },
  bubble: {
    radiusMapsTo: 'value',
  },
  height: '400px',
}

const noData: ChartTabularData = []

export const bubbleLinearExample: Example = {
  options: bubbleDoubleLinearOptions,
  data: bubbleDoubleLinearData,
}

export const bubbleAlwaysRulerTooltipExample: Example = {
  options: bubbleAlwaysRulerTooltipOptions,
  data: bubbleTimeSeriesData,
}

export const bubbleTimeSeriesExample: Example = {
  options: bubbleTimeSeriesOptions,
  data: bubbleTimeSeriesData,
}

export const bubbleDiscreteExample: Example = {
  options: bubbleDiscreteOptions,
  data: bubbleDiscreteData,
}

export const bubbleDualDiscreteExample: Example = {
  options: bubbleDualDiscreteOptions,
  data: bubbleDualDiscreteData,
}

export const bubbleEmptyStateExample: Example = {
  options: bubbleEmptyStateOptions,
  data: noData,
}

export const bubbleSkeletonExample: Example = {
  options: bubbleSkeletonOptions,
  data: noData,
}
