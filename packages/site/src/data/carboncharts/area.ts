import { type AreaChartOptions, type StackedAreaChartOptions, ScaleTypes } from '@carbon/charts'
import {
  areaTimeSeriesData as data,
  areaDiscreteData as dataDiscrete,
  areaCurvedData as dataCurved,
  areaBoundedData as dataBounded,
  areaSparkLineData as sparkLineData,
  stackedAreaData as stackedData,
  stackedAreaUnevenData as stackedDataUneven,
  stackedAreaDeltaData as stackedDataDelta,
  stackedAreaToolbarData as stackedToolbarData,
} from '../datasets/area'
import { addZoomBarToOptions } from './zoombar'
import type { AxisChartOptions } from '@carbon/charts'
import type { ChartTypes, Example } from './types'

const vanilla = 'AreaChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['AreaChartComponent', 'ibm-area-chart'],
  vue: `Ccv${vanilla}`,
}

const stackedVanilla = 'StackedAreaChart'

export const chartTypesStacked: ChartTypes = {
  vanilla: stackedVanilla,
  svelte: stackedVanilla,
  react: stackedVanilla,
  angular: ['StackedAreaChartComponent', 'ibm-stacked-area-chart'],
  vue: `Ccv${stackedVanilla}`,
}

const options: AreaChartOptions = {
  title: 'Time Series',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
    left: {
      mapsTo: 'value',
      title: 'Conversion rate',
      scaleType: ScaleTypes.LINEAR,
    },
  },
  height: '400px',
}

const optionsAlwaysRulerTooltip: AreaChartOptions = {
  title: 'Area (tooltip.alwaysShowRulerTooltip=true)',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
    left: {
      mapsTo: 'value',
      title: 'Conversion rate',
      scaleType: ScaleTypes.LINEAR,
    },
  },
  tooltip: {
    alwaysShowRulerTooltip: true,
  },
  height: '400px',
}

const optionsCurved: AreaChartOptions = {
  title: 'Time Series (Natural Curve)',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
    left: {
      mapsTo: 'value',
      scaleType: ScaleTypes.LINEAR,
    },
  },
  curve: 'curveNatural',
  height: '400px',
}

const optionsDiscrete: AreaChartOptions = {
  title: 'Discrete Domain',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'key',
      scaleType: ScaleTypes.LABELS,
    },
    left: {
      mapsTo: 'value',
      title: 'Conversion rate',
      scaleType: ScaleTypes.LINEAR,
    },
  },
  height: '400px',
}

const optionsBounded: AreaChartOptions = {
  title: 'Time Series (Natural Curve, Bounded)',
  legend: {
    enabled: false,
  },
  bounds: {
    upperBoundMapsTo: 'max',
    lowerBoundMapsTo: 'min',
  },
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
    left: {
      mapsTo: 'value',
      scaleType: ScaleTypes.LINEAR,
    },
  },
  curve: 'curveNatural',
  height: '400px',
}

const optionsSkeleton: AreaChartOptions = {
  ...optionsBounded,
  title: 'Skeleton',
  data: {
    loading: true,
  },
}

const optionsEmpty: AreaChartOptions = {
  title: 'No Data',
  axes: {
    left: {},
    bottom: {
      scaleType: ScaleTypes.LABELS,
    },
  },
  height: '400px',
}

const optionsMultipleBounded = {
  title: 'Multiple Bounded Areas (Natural Curve)',
  legend: {
    enabled: false,
  },
  bounds: {
    upperBoundMapsTo: 'max',
    lowerBoundMapsTo: 'min',
  },
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'date',
      scaleType: 'time',
      highlights: {
        highlightStartMapsTo: 'startHighlight',
        highlightEndMapsTo: 'endHighlight',
        labelMapsTo: 'label',
        data: [
          {
            startHighlight: new Date(2023, 0, 3),
            label: 'Custom formatter',
            endHighlight: new Date(2023, 0, 8),
          },
          {
            startHighlight: new Date(2023, 0, 13),
            label: 'Custom formatter',
            endHighlight: new Date(2023, 0, 14),
          },
        ],
      },
    },
    left: {
      mapsTo: 'value',
      scaleType: 'linear',
    },
  },
  curve: 'curveNatural',
  height: '400px',
}

const optionsZoomBar: AreaChartOptions = addZoomBarToOptions(
  Object.assign({}, optionsMultipleBounded) as AxisChartOptions,
)

const optionsSpark: AreaChartOptions = {
  title: 'Sparkline',
  height: '150px',
  grid: {
    x: {
      enabled: false,
    },
    y: {
      enabled: false,
    },
  },
  axes: {
    bottom: {
      visible: false,
      title: '2019 Annual Sales Figures',
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
    left: {
      visible: false,
      mapsTo: 'value',
      scaleType: ScaleTypes.LINEAR,
    },
  },
  color: {
    gradient: {
      enabled: true,
    },
  },
  points: {
    enabled: false,
  },
  legend: {
    enabled: false,
  },
}

export const examples: Example[] = [
  {
    data,
    options,
    tags: ['test'],
  },
  {
    data,
    options: optionsAlwaysRulerTooltip,
    tags: ['test'],
  },
  {
    data: sparkLineData,
    options: optionsSpark,
    tags: ['test'],
  },
  {
    data: dataDiscrete,
    options: optionsDiscrete,
    tags: ['test'],
  },
  {
    data: dataCurved,
    options: optionsCurved,
    tags: ['test'],
  },
  {
    data: dataBounded,
    options: optionsBounded,
    tags: ['bounded', 'time'],
  },
  {
    data: dataBounded,
    options: optionsMultipleBounded,
    tags: ['test', 'highlights', 'bounded'],
  },
  {
    data: dataBounded,
    options: optionsZoomBar,
    tags: ['test', 'highlights', 'zoombar'],
  },
  {
    data: dataBounded,
    options: optionsSkeleton,
    tags: ['test', 'skeleton'],
  },
  { data: [], tags: ['empty'], options: optionsEmpty },
]

// ── Stacked area data (from datasets/area) ─────────────────────────────────────

// ── Stacked area options ──────────────────────────────────────────────────────

const stackedOptions: StackedAreaChartOptions = {
  title: 'Time Series',
  axes: {
    left: {
      stacked: true,
      scaleType: ScaleTypes.LINEAR,
      mapsTo: 'value',
    },
    bottom: {
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
    },
  },
  curve: 'curveMonotoneX',
  height: '400px',
}

const stackedOptionsPercentage: StackedAreaChartOptions = {
  title: 'Time Series (Percentage)',
  axes: {
    left: {
      stacked: true,
      percentage: true,
      ticks: {
        formatter: (tick: number | Date) => `${tick as number}%`,
      },
    },
    bottom: {
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
    },
  },
  curve: 'curveMonotoneX',
  height: '400px',
}

const stackedOptionsUneven: StackedAreaChartOptions = {
  title: 'Time Series (Uneven Data)',
  axes: {
    left: {
      stacked: true,
    },
    bottom: {
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
    },
  },
  curve: 'curveMonotoneX',
  height: '400px',
}

const stackedOptionsDelta: StackedAreaChartOptions = {
  title: 'Area chart with Delta Tooltip',
  axes: {
    left: {
      stacked: true,
      scaleType: ScaleTypes.LINEAR,
      mapsTo: 'value',
    },
    bottom: {
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
    },
  },
  tooltip: {
    showTotal: true,
    totalLabel: 'Delta',
    customTotalCalculation: (data) => {
      const values = data.map((d: { value: number }) => d.value).filter((v: number) => v != null)
      if (values.length === 0) return 0
      return Math.max(...values) - Math.min(...values)
    },
  },
  curve: 'curveMonotoneX',
  height: '400px',
}

const stackedOptionsToolbar: StackedAreaChartOptions = {
  title: 'Vertical stacked area (time series) w/toolbar override',
  axes: {
    left: {
      mapsTo: 'value',
      stacked: true,
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  toolbar: {
    enabled: true,
    numberOfIcons: 3,
    controls: [{ type: 'Zoom in' }, { type: 'Zoom out' }, { type: 'Reset zoom' }],
  },
  zoomBar: {
    top: {
      enabled: true,
    },
  },
  height: '400px',
}

export const examplesStacked: Example[] = [
  {
    data: stackedData,
    options: stackedOptions,
    tags: ['test'],
  },
  {
    data: stackedData,
    options: stackedOptionsPercentage,
    tags: ['test'],
  },
  {
    data: stackedDataUneven,
    options: stackedOptionsUneven,
    tags: ['test'],
  },
  {
    data: stackedDataDelta,
    options: stackedOptionsDelta,
    tags: ['test'],
  },
  {
    data: stackedToolbarData,
    options: stackedOptionsToolbar,
    tags: ['test', 'toolbar', 'zoombar'],
  },
]

export { stackedData, stackedDataUneven, stackedDataDelta, stackedToolbarData }
