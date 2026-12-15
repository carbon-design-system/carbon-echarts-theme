import {
  type LineChartOptions,
  ScaleTypes,
  LegendPositions,
  LegendOrientations,
  TickRotations,
} from '@carbon/charts'
import type { ChartTypes, Example } from './types'
import { magenta70, cyan70, purple60, gray30, cyan40 } from '@carbon/colors'
import {
  lineData,
  lineLongLabelData,
  lineSelectedGroupsData,
  lineTimeSeriesData,
  lineTimeSeriesDenseData,
  lineTimeSeriesFrenchLocaleData,
  lineTimeSeriesDataRotatedTicks,
  lineLogAxisData,
  lineTimeSeriesDualAxesData,
} from '../datasets/line'

export { lineTimeSeriesData }

const vanilla = 'LineChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['LineChartComponent', 'ibm-line-chart'],
  vue: `Ccv${vanilla}`,
}

const lineOptions: LineChartOptions = {
  title: 'Line (discrete)',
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

const lineLongLabelOptions: LineChartOptions = {
  title: 'Truncated labels (line)',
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

const lineCustomDomainOptions: LineChartOptions = {
  title: 'Custom domain (line)',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'key',
      scaleType: ScaleTypes.LABELS,
      domain: ['Qty', 'More', 'Misc'],
    },
    left: {
      domain: [10000, 50000],
      mapsTo: 'value',
      title: 'Conversion rate',
      scaleType: ScaleTypes.LINEAR,
    },
  },
  height: '400px',
}

const lineSelectedGroupsOptions: LineChartOptions = {
  title: 'Pre-selected groups (line)',
  data: {
    selectedGroups: ['Dataset 1', 'Dataset 3'],
  },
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

const lineCustomColorOptions: LineChartOptions = {
  title: 'Custom colors (line)',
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
  color: {
    scale: {
      'Dataset 1': magenta70,
      'Dataset 2': cyan70,
      'Dataset 3': purple60,
      'Dataset 4': gray30,
    },
  },
  height: '400px',
}

const lineTimeSeriesOptions: LineChartOptions = {
  title: 'Line (time series)',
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
  curve: 'curveMonotoneX',
  height: '400px',
}

const lineTimeSeriesWithThresholdsOptions: LineChartOptions = {
  title: 'Thresholds (line)',
  axes: {
    bottom: {
      title: '2023 Annual Sales Figures',
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
      thresholds: [
        {
          value: new Date(2023, 0, 11),
          label: 'Custom formatter',
          valueFormatter: (d: Date) =>
            new Intl.DateTimeFormat('en-CA', { month: 'short', day: '2-digit' }).format(d),
        },
      ],
    },
    left: {
      mapsTo: 'value',
      title: 'Conversion rate',
      scaleType: ScaleTypes.LINEAR,
      thresholds: [
        { value: 55000, label: 'Custom label', fillColor: 'orange' },
        { value: 10000, fillColor: cyan40 },
      ],
    },
  },
  curve: 'curveMonotoneX',
  height: '400px',
}

const lineTimeSeriesDenseOptions: LineChartOptions = {
  title: 'Line (dense time series)',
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
  curve: 'curveMonotoneX',
  height: '400px',
}

const lineTimeSeriesRotatedTicksOptions: LineChartOptions = {
  title: 'Rotated ticks (line)',
  axes: {
    bottom: {
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
      ticks: {
        rotation: TickRotations.ALWAYS,
      },
    },
    left: {
      mapsTo: 'value',
    },
  },
  legend: {
    clickable: false,
  },
  height: '400px',
}

const lineLogAxisOptions: LineChartOptions = {
  title: 'Log Axis',
  axes: {
    bottom: {
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
    },
    left: {
      mapsTo: 'value',
      scaleType: ScaleTypes.LOG,
      includeZero: false,
    },
  },
  height: '400px',
}

const dualLine: LineChartOptions = {
  title: 'Line + Line (dual axes)',
  axes: {
    left: {
      title: 'Temperature (°C)',
      mapsTo: 'temp',
    },
    bottom: {
      scaleType: ScaleTypes.TIME,
      mapsTo: 'date',
      title: 'Date',
    },
    right: {
      title: 'Rainfall (mm)',
      mapsTo: 'rainfall',
      correspondingDatasets: ['Rainfall'],
    },
  },
  curve: 'curveMonotoneX',
  height: '400px',
}

const lineOptionsLegendOrientation: LineChartOptions = {
  title: 'Left aligned vertical legend (line)',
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
  legend: {
    position: LegendPositions.LEFT,
    orientation: LegendOrientations.VERTICAL,
  },
  height: '400px',
}

const lineTimeSeriesFrenchLocale: LineChartOptions = {
  title: 'Line (time series) - Time interval monthly with French locale',
  axes: {
    left: {
      ticks: {},
      mapsTo: 'value',
    },
    bottom: {
      scaleType: ScaleTypes.TIME,
      ticks: {},
      mapsTo: 'date',
    },
  },
  tooltip: {},
  legend: {
    clickable: false,
  },
  height: '400px',
  locale: {
    code: 'fr-FR',
  },
}

// ── Named parity exports used by LinePage ─────────────────────────────────────
// Each constant is a ready-to-use CarbonChartExample (options + data) for the
// corresponding ECharts variant slug on the Line page.

export const lineDiscreteExample: Example = { options: lineOptions, data: lineData, tags: ['test'] }
export const lineRotatedTicksExample: Example = {
  options: lineTimeSeriesRotatedTicksOptions,
  data: lineTimeSeriesDataRotatedTicks,
  tags: ['test', 'axes', 'time'],
}
export const lineLocaleExample: Example = {
  options: lineTimeSeriesFrenchLocale,
  data: lineTimeSeriesFrenchLocaleData,
  tags: ['test', 'axes', 'time', 'locale'],
}
export const lineLogAxisExample: Example = {
  options: lineLogAxisOptions,
  data: lineLogAxisData,
  tags: ['test', 'axes'],
}
export const lineCustomColorsExample: Example = {
  options: lineCustomColorOptions,
  data: lineData,
  tags: ['test', 'colors'],
}
export const lineSelectedGroupsExample: Example = {
  options: lineSelectedGroupsOptions,
  data: lineSelectedGroupsData,
  tags: ['test', 'legend'],
}
export const lineLegendOrientationExample: Example = {
  options: lineOptionsLegendOrientation,
  data: lineData,
  tags: ['test', 'legend'],
}
export const lineThresholdsExample: Example = {
  options: lineTimeSeriesWithThresholdsOptions,
  data: lineTimeSeriesData,
  tags: ['test', 'axes', 'time', 'thresholds'],
}
export const lineLongLabelExample: Example = {
  options: lineLongLabelOptions,
  data: lineLongLabelData,
  tags: ['test', 'truncation'],
}
export const lineCustomDomainExample: Example = {
  options: lineCustomDomainOptions,
  data: lineData,
  tags: ['test', 'axes'],
}
export const lineTimeSeriesExample: Example = {
  options: lineTimeSeriesOptions,
  data: lineTimeSeriesData,
  tags: ['test', 'axes', 'time'],
}
export const lineTimeSeriesDenseExample: Example = {
  options: lineTimeSeriesDenseOptions,
  data: lineTimeSeriesDenseData,
  tags: ['test', 'axes', 'time'],
}
export const lineDualAxisExample: Example = {
  options: dualLine,
  data: lineTimeSeriesDualAxesData,
  tags: ['test', 'axes', 'time', 'dual'],
}
