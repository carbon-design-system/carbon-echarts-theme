import {
  type LineChartOptions,
  ScaleTypes,
  LegendPositions,
  LegendOrientations,
  TickRotations,
  TimeIntervalNames,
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
  lineInterval15SecondData,
  lineIntervalMinuteData,
  lineInterval30MinuteData,
  lineIntervalHourlyData,
  lineIntervalDailyData,
  lineIntervalMonthlyData,
  lineIntervalQuarterlyData,
  lineIntervalYearlyData,
  lineIntervalSingleDatumData,
  lineIntervalTwoIdenticalLabelsData,
  lineIntervalAllPrimaryData,
  lineTimeSeriesZoomBarData,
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

// ── Time-axis interval examples and states (Carbon page order, after the examples above) ──

const timeScaleOptions = (
  title: string,
  extra: Partial<LineChartOptions> = {},
): LineChartOptions => ({
  title,
  axes: { left: {}, bottom: { scaleType: ScaleTypes.TIME } },
  legend: { clickable: false },
  height: '400px',
  ...extra,
})

const lineTimeAxes: LineChartOptions['axes'] = {
  bottom: { title: '2023 Annual Sales Figures', mapsTo: 'date', scaleType: ScaleTypes.TIME },
  left: { mapsTo: 'value', title: 'Conversion rate', scaleType: ScaleTypes.LINEAR },
}

export const lineTooltipRulerExample: Example = {
  options: {
    title: 'Line (tooltip.alwaysShowRulerTooltip=true)',
    axes: lineTimeAxes,
    tooltip: { alwaysShowRulerTooltip: true },
    height: '400px',
  },
  data: lineTimeSeriesData,
  tags: ['test'],
}
export const lineEmptyStateExample: Example = {
  options: {
    title: 'Line (empty state)',
    axes: lineTimeAxes,
    curve: 'curveMonotoneX',
    height: '400px',
  },
  data: [],
  tags: ['empty'],
}
export const lineSkeletonExample: Example = {
  options: {
    title: 'Line (skeleton)',
    axes: lineTimeAxes,
    curve: 'curveMonotoneX',
    data: { loading: true },
    height: '400px',
  },
  data: [],
  tags: ['skeleton'],
}
export const lineZoomBarExample: Example = {
  options: {
    title: 'Line (time series) - two icons',
    axes: {
      bottom: { title: '2019 Annual Sales Figures', mapsTo: 'date', scaleType: ScaleTypes.TIME },
      left: { mapsTo: 'value', title: 'Conversion rate', scaleType: ScaleTypes.LINEAR },
    },
    curve: 'curveMonotoneX',
    toolbar: {
      enabled: true,
      numberOfIcons: 2,
      controls: [{ type: 'Reset zoom' }, { type: 'Zoom in' }, { type: 'Zoom out' }],
    },
    zoomBar: { top: { enabled: true } },
    height: '400px',
  },
  data: lineTimeSeriesZoomBarData,
  tags: ['time', 'zoombar', 'toolbar'],
}
export const lineInterval15SecondExample: Example = {
  options: timeScaleOptions('Line (time series) - 15 second interval'),
  data: lineInterval15SecondData,
  tags: ['axes', 'time'],
}
export const lineIntervalMinuteExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval minute'),
  data: lineIntervalMinuteData,
  tags: ['axes', 'time'],
}
export const lineInterval30MinutesExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval 30minutes'),
  data: lineInterval30MinuteData,
  tags: ['axes', 'time'],
}
export const lineIntervalHourlyExample: Example = {
  options: timeScaleOptions(
    "Line (time series) - Time interval hourly with default ticks formats ('MMM d, hh a' and 'hh a')",
  ),
  data: lineIntervalHourlyData,
  tags: ['axes', 'time'],
}
export const lineIntervalHourlyCustomExample: Example = {
  options: timeScaleOptions(
    "Line (time series) - Time interval hourly with custom ticks formats ('MMM d, HH:mm' and 'HH:mm')",
    {
      timeScale: {
        timeIntervalFormats: { hourly: { primary: 'MMM d, HH:mm', secondary: 'HH:mm' } },
      },
    },
  ),
  data: lineIntervalHourlyData,
  tags: ['axes', 'time'],
}
export const lineIntervalDailyExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval daily'),
  data: lineIntervalDailyData,
  tags: ['axes', 'time'],
}
export const lineIntervalWeeklyExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval weekly', {
    timeScale: { showDayName: true },
  }),
  data: lineIntervalDailyData,
  tags: ['axes', 'time'],
}
export const lineIntervalMonthlyExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval monthly'),
  data: lineIntervalMonthlyData,
  tags: ['axes', 'time'],
}
export const lineIntervalQuarterlyExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval quarterly'),
  data: lineIntervalQuarterlyData,
  tags: ['axes', 'time'],
}
export const lineIntervalYearlyExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval yearly'),
  data: lineIntervalYearlyData,
  tags: ['axes', 'time'],
}
export const lineIntervalOverrideExample: Example = {
  options: timeScaleOptions('Line (time series) - Time interval override', {
    timeScale: { timeInterval: TimeIntervalNames.monthly },
  }),
  data: lineIntervalQuarterlyData,
  tags: ['axes', 'time'],
}
export const lineSingleDatumExample: Example = {
  options: timeScaleOptions('Line (time series) - Single datum'),
  data: lineIntervalSingleDatumData,
  tags: ['axes', 'time'],
}
export const lineAddSpaceOnEdgesExample: Example = {
  options: timeScaleOptions('Line (time series) - addSpaceOnEdges = 0', {
    timeScale: { addSpaceOnEdges: 0 },
  }),
  data: lineIntervalDailyData,
  tags: ['axes', 'time'],
}
export const lineTwoIdenticalLabelsExample: Example = {
  options: timeScaleOptions('Line (time series) - Two identical labels', {
    timeScale: { addSpaceOnEdges: 0 },
  }),
  data: lineIntervalTwoIdenticalLabelsData,
  tags: ['axes', 'time'],
}
export const lineAllLabelsPrimaryExample: Example = {
  options: timeScaleOptions('Line (time series) - All labels in primary format', {
    timeScale: { addSpaceOnEdges: 0 },
  }),
  data: lineIntervalAllPrimaryData,
  tags: ['axes', 'time'],
}
