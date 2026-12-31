import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import {
  lineCustomDomainExample,
  lineRotatedTicksExample,
  lineInterval15SecondExample,
  lineIntervalMinuteExample,
  lineInterval30MinutesExample,
  lineIntervalHourlyExample,
  lineIntervalHourlyCustomExample,
  lineIntervalDailyExample,
  lineIntervalWeeklyExample,
  lineIntervalMonthlyExample,
  lineIntervalQuarterlyExample,
  lineIntervalYearlyExample,
  lineIntervalOverrideExample,
  lineLocaleExample,
  lineLogAxisExample,
  lineCustomColorsExample,
  lineSelectedGroupsExample,
  lineLegendOrientationExample,
  lineThresholdsExample,
  lineSingleDatumExample,
  lineLongLabelExample,
  lineDiscreteExample,
  lineTooltipRulerExample,
  lineTimeSeriesExample,
  lineTimeSeriesDenseExample,
  lineAddSpaceOnEdgesExample,
  lineTwoIdenticalLabelsExample,
  lineDualAxisExample,
  lineAllLabelsPrimaryExample,
  lineZoomBarExample,
  lineEmptyStateExample,
  lineSkeletonExample,
} from '../data/carboncharts/line'

/** An example that exists on the Carbon Charts Line page. Both tabs render the same list. */
export interface LineExample {
  /** Variant slug under `data/<engine>/line/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
  /** ECharts only: overlay the skeleton shimmer instead of drawing data. */
  showLoading?: boolean
}

/** An example with no Carbon Charts equivalent. Listed after the Carbon examples. */
export interface LineExtra {
  variant: string
  title: string
  height?: string
}

/** In the same order as https://charts.carbondesignsystem.com/line. */
export const lineExamples: LineExample[] = [
  { variant: 'custom-domain', carbonExample: lineCustomDomainExample },
  { variant: 'rotated-ticks', carbonExample: lineRotatedTicksExample },
  { variant: 'interval-15-second', carbonExample: lineInterval15SecondExample },
  { variant: 'interval-minute', carbonExample: lineIntervalMinuteExample },
  { variant: 'interval-30-minutes', carbonExample: lineInterval30MinutesExample },
  { variant: 'interval-hourly', carbonExample: lineIntervalHourlyExample },
  { variant: 'interval-hourly-custom-format', carbonExample: lineIntervalHourlyCustomExample },
  { variant: 'interval-daily', carbonExample: lineIntervalDailyExample },
  { variant: 'interval-weekly', carbonExample: lineIntervalWeeklyExample },
  { variant: 'interval-monthly', carbonExample: lineIntervalMonthlyExample },
  { variant: 'interval-quarterly', carbonExample: lineIntervalQuarterlyExample },
  { variant: 'interval-yearly', carbonExample: lineIntervalYearlyExample },
  { variant: 'interval-override', carbonExample: lineIntervalOverrideExample },
  { variant: 'locale', carbonExample: lineLocaleExample },
  { variant: 'log-axis', carbonExample: lineLogAxisExample },
  { variant: 'custom-colors', carbonExample: lineCustomColorsExample },
  { variant: 'selected-groups', carbonExample: lineSelectedGroupsExample },
  { variant: 'legend-orientation', carbonExample: lineLegendOrientationExample },
  { variant: 'thresholds', carbonExample: lineThresholdsExample },
  { variant: 'single-datum', carbonExample: lineSingleDatumExample },
  { variant: 'long-label', carbonExample: lineLongLabelExample },
  { variant: 'discrete', carbonExample: lineDiscreteExample },
  { variant: 'tooltip-ruler', carbonExample: lineTooltipRulerExample },
  { variant: 'time-series', carbonExample: lineTimeSeriesExample },
  { variant: 'time-series-dense', carbonExample: lineTimeSeriesDenseExample },
  { variant: 'add-space-on-edges', carbonExample: lineAddSpaceOnEdgesExample },
  { variant: 'two-identical-labels', carbonExample: lineTwoIdenticalLabelsExample },
  {
    variant: 'dual-axis',
    carbonExample: lineDualAxisExample,
  },
  { variant: 'all-labels-primary', carbonExample: lineAllLabelsPrimaryExample },
  {
    variant: 'zoom-bar',
    carbonExample: lineZoomBarExample,
  },
  {
    variant: 'empty-state',
    carbonExample: lineEmptyStateExample,
  },
  {
    variant: 'skeleton',
    carbonExample: lineSkeletonExample,
    showLoading: true,
  },
]

/** Extras per engine, listed under "Additional examples". */
export const lineExtras: Record<ExampleEngine, LineExtra[]> = {
  echarts: [
    {
      variant: 'rainfall',
      title: 'Rainfall vs Evaporation — area fill + markArea annotation',
      height: '360px',
    },
    {
      variant: 'stock',
      title: 'Weekly Stock Price Trends — 5-series smooth + dataZoom slider',
      height: '420px',
    },
    {
      variant: 'stacked-area',
      title: 'Channel Traffic — stacked smooth area with gradient fills',
      height: '360px',
    },
    { variant: 'step', title: 'Server Alert States — step line with area fill' },
    { variant: 'spark', title: 'Spark lines — KPI summary card' },
    { variant: 'zoom', title: 'Daily KPI Trends — interactive zoom + toolbox', height: '400px' },
  ],
  semiotic: [{ variant: 'step', title: 'Line (step) — step curve interpolation' }],
}
