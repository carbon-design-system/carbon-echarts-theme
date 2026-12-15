import { type BarChartOptions, type ChartTabularData, ScaleTypes, Alignments } from '@carbon/charts'
import type { ChartTypes, Example } from './types'
import { magenta70, cyan70 } from '@carbon/colors'
import {
  simpleBarData,
  simpleBarDataCustomTicks,
  simpleHorizontalBarLongLabelData,
  simpleBarTimeSeriesData,
  simpleBarTimeSeriesDenseData,
  floatingHorizontalTimeSeriesData as floatingHorizontalBarTimeSeriesData,
  floatingBarData,
  floatingHorizontalBarData,
  groupedBarData,
  groupedBarCompactData,
  groupedBarTimeSeriesData,
  groupedBarTimeSeriesDenseData,
  stackedBarData,
  stackedBarNegativeData,
  stackedBarTimeSeriesData,
  stackedBarShortIntervalTimeSeriesData,
} from '../datasets/bar'

const vanilla = 'SimpleBarChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: 'BarChartSimple',
  react: vanilla,
  angular: ['SimpleBarChartComponent', 'ibm-simple-bar-chart'],
  vue: `Ccv${vanilla}`,
}

const simpleBarOptions: BarChartOptions = {
  title: 'Vertical simple bar (discrete)',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
  },
  height: '400px',
  accessibility: {
    svgAriaLabel: 'Simple bar chart',
  },
}

const simpleBarColorOverrideOptions: BarChartOptions = {
  title: 'Custom colors (simple bar)',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      scaleType: ScaleTypes.LABELS,
      mapsTo: 'group',
    },
  },
  color: {
    pairing: {
      option: 2,
    },
    scale: {
      Qty: magenta70,
      Misc: cyan70,
    },
  },
  height: '400px',
}

const simpleBarCustomLegendOrderOptions: BarChartOptions = {
  title: 'Custom legend order (simple bar)',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
  },
  legend: {
    order: ['Restocking', 'Misc', 'Sold', 'Qty', 'More'],
  },
  height: '400px',
}

const simpleBarAdditionalLegendItemsOptions: BarChartOptions = {
  title: 'Additional legend items (simple bar)',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
  },
  legend: {
    additionalItems: [
      {
        type: 'line',
        name: 'Line',
      },
      {
        type: 'area',
        name: 'Poor area',
      },
      {
        type: 'area',
        name: 'Satisfactory area',
      },
      {
        type: 'area',
        name: 'Great area',
      },
      {
        type: 'quartile',
        name: 'Quartiles',
      },
      {
        type: 'size',
        name: 'Size',
      },
      {
        type: 'radius',
        name: 'Radius',
      },
    ],
  },
  height: '400px',
}

const simpleBarOptionsCustomTicks: BarChartOptions = {
  title: 'Custom ticks (simple bar)',
  axes: {
    left: {
      mapsTo: 'value',
      ticks: {
        values: [0, 1.2, 1.3, 2],
      },
    },
    bottom: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
  },
  height: '400px',
}

const simpleBarCenteredLegendOptions: BarChartOptions = {
  title: 'Centered legend (simple bar)',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
  },
  legend: {
    alignment: Alignments.CENTER,
  },
  height: '400px',
}

const simpleBarFixedDomainOptions: BarChartOptions = {
  title: 'Custom domain (simple bar)',
  axes: {
    left: {
      mapsTo: 'value',
      domain: [-100000, 100000],
    },
    bottom: {
      scaleType: ScaleTypes.LABELS,
      mapsTo: 'group',
    },
  },
  height: '400px',
}

const simpleHorizontalBarOptions: BarChartOptions = {
  title: 'Horizontal simple bar (discrete)',
  axes: {
    left: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
    bottom: {
      mapsTo: 'value',
    },
  },
  height: '400px',
}

// const simpleHorizontalBarCenteredLegendOptions: BarChartOptions = {
// 	title: 'Horizontal simple bar (centered legend)',
// 	axes: {
// 		left: {
// 			mapsTo: 'group',
// 			scaleType: ScaleTypes.LABELS
// 		},
// 		bottom: {
// 			mapsTo: 'value'
// 		}
// 	},
// 	legend: {
// 		alignment: Alignments.CENTER
// 	}
// }

const simpleHorizontalBarLongLabelOptions: BarChartOptions = {
  title: 'Truncated labels (simple bar)',
  axes: {
    left: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
      truncation: {
        type: 'mid_line',
        threshold: 10,
        numCharacter: 14,
      },
    },
    bottom: {
      mapsTo: 'value',
    },
  },
  legend: {
    truncation: {
      type: 'mid_line',
      threshold: 15,
      numCharacter: 12,
    },
  },
  height: '400px',
}

const simpleBarTimeSeriesOptions: BarChartOptions = {
  title: 'Vertical simple bar (time series)',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  height: '400px',
}

// More complete in that it reformats everything to Turkish - both axes and tooltip
const simpleBarTurkishLocaleOptions: BarChartOptions = {
  title: 'Turkish locale',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  locale: {
    code: 'tr-TR',
  },
}

// using locale interface to reformat everything to Arabic
const simpleBarArabicLocaleOptions: BarChartOptions = {
  title: 'Arabic locale',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  locale: {
    code: 'ar-SA',
  },
}

// using locale interface to reformat everything to Iranian
const simpleBarIranianLocaleOptions: BarChartOptions = {
  title: 'Iranian locale',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  locale: {
    code: 'fa-IR',
  },
}

// using locale interface to reformat everything to Japanese
const simpleBarJapaneseLocaleOptions: BarChartOptions = {
  title: 'Japanese locale',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  locale: {
    code: 'ja-JP',
  },
  height: '400px',
}

// using locale interface to reformat everything to Hindi
const simpleBarHindiLocaleOptions: BarChartOptions = {
  title: 'Hindi locale',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  locale: {
    code: 'hi-IN',
  },
}

// using locale interface to reformat everything to Bangla
const simpleBarBanglaLocaleOptions: BarChartOptions = {
  title: 'Bangla locale',
  axes: {
    left: {
      mapsTo: 'value',
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
  },
  locale: {
    code: 'bn-BD',
  },
}

// Horizontal simple time series
const simpleHorizontalBarTimeSeriesOptions: BarChartOptions = {
  title: 'Horizontal simple bar (time series)',
  axes: {
    left: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
    bottom: {
      mapsTo: 'value',
    },
  },
  height: '400px',
}

// Vertical simple time series with dense data
const simpleBarTimeSeriesDenseOptions: BarChartOptions = {
  title: 'Vertical simple bar (time series - dense data, Turkish)',
  axes: {
    left: {
      mapsTo: 'value',
      ticks: {
        formatter: (tick: number | Date) => {
          if (typeof tick === 'number') {
            return tick?.toLocaleString?.('tr-TR')
          }
          return tick.toString() // Fallback for Date type
        },
      },
    },
    bottom: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
      ticks: {
        formatter: (tick: number | Date) => {
          if (tick instanceof Date) {
            return tick.toLocaleDateString('tr-TR', { month: 'short', day: 'numeric' })
          }
          return tick.toString() // Fallback for number type
        },
      },
    },
  },
  tooltip: {
    valueFormatter: (value: number | Date, category: string) => {
      if (category == 'x-value' && value instanceof Date)
        return value.toLocaleDateString('tr-TR', { month: 'long', day: 'numeric' })
      if (category == 'y-value' && typeof value === 'number')
        return value?.toLocaleString?.('tr-TR')
      return value.toString()
    },
  },
  bars: { maxWidth: 200 },
  height: '400px',
}

const floatingHorizontalBarTimeSeriesOptions: BarChartOptions = {
  title: 'Horizontal floating bar (time series)',
  axes: {
    left: {
      mapsTo: 'date',
      scaleType: ScaleTypes.TIME,
    },
    bottom: {
      mapsTo: 'value',
    },
  },
  height: '400px',
}

const simpleBarEmptyStateOptions: BarChartOptions = {
  title: 'Vertical simple bar (empty state)',
  axes: {
    left: {},
    bottom: {
      scaleType: ScaleTypes.LABELS,
    },
  },
  height: '400px',
}

const simpleBarSkeletonOptions: BarChartOptions = {
  title: 'Vertical simple bar (skeleton)',
  axes: {
    left: {},
    bottom: {
      scaleType: ScaleTypes.LABELS,
    },
  },
  data: {
    loading: true,
  },
  height: '400px',
}

const simpleHorizontalBarEmptyStateOptions: BarChartOptions = {
  title: 'Horizontal simple bar (empty state)',
  axes: {
    left: {
      scaleType: ScaleTypes.LABELS,
    },
    bottom: {},
  },
}

const simpleHorizontalBarSkeletonOptions: BarChartOptions = {
  title: 'Horizontal simple bar (skeleton)',
  axes: {
    left: {
      scaleType: ScaleTypes.LABELS,
    },
    bottom: {},
  },
  data: {
    loading: true,
  },
  height: '400px',
}

const floatingBarOptions: BarChartOptions = {
  title: 'Floating vertical bar (discrete)',
  axes: {
    left: {
      mapsTo: 'value',
      includeZero: false,
    },
    bottom: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
  },
  height: '400px',
}

const floatingHorizontalBarOptions: BarChartOptions = {
  title: 'Floating horizontal bar (discrete)',
  axes: {
    left: {
      mapsTo: 'group',
      scaleType: ScaleTypes.LABELS,
    },
    bottom: {
      mapsTo: 'value',
      includeZero: false,
    },
  },
  height: '400px',
}

const noData: ChartTabularData = []
const simpleBarCenteredLegendData: ChartTabularData = simpleBarData
const simpleHorizontalBarData: ChartTabularData = simpleBarData
const simpleBarLocaleData: ChartTabularData = simpleBarTimeSeriesData
const simpleHorizontalBarTimeSeriesData: ChartTabularData = simpleBarTimeSeriesData

export const examples: Example[] = [
  {
    options: simpleBarOptions,
    data: simpleBarData,
    tags: ['test'],
  },
  {
    options: simpleBarTimeSeriesOptions,
    data: simpleBarTimeSeriesData,
    tags: ['test'],
  },
  {
    options: simpleBarTimeSeriesDenseOptions,
    data: simpleBarTimeSeriesDenseData,
  },
  {
    options: simpleBarSkeletonOptions,
    data: noData,
    tags: ['skeleton'],
  },
  {
    options: simpleBarEmptyStateOptions,
    data: noData,
    tags: ['empty'],
  },
  {
    options: simpleHorizontalBarOptions,
    data: simpleHorizontalBarData,
    tags: ['test'],
  },
  {
    options: simpleHorizontalBarTimeSeriesOptions,
    data: simpleHorizontalBarTimeSeriesData,
    tags: ['test'],
  },
  {
    options: simpleHorizontalBarEmptyStateOptions,
    data: noData,
    tags: ['empty'],
  },
  {
    options: simpleHorizontalBarSkeletonOptions,
    data: noData,
    tags: ['skeleton'],
  },
  {
    options: floatingHorizontalBarTimeSeriesOptions,
    data: floatingHorizontalBarTimeSeriesData,
    tags: ['test'],
  },
  {
    options: floatingBarOptions,
    data: floatingBarData,
    tags: ['test'],
  },
  {
    options: floatingHorizontalBarOptions,
    data: floatingHorizontalBarData,
    tags: ['test'],
  },
  {
    data: simpleBarDataCustomTicks,
    options: simpleBarOptionsCustomTicks,
    tags: ['axes'],
  },
  {
    data: simpleBarData,
    options: simpleBarFixedDomainOptions,
    tags: ['test', 'axes'],
  },
  {
    data: simpleBarData,
    options: simpleBarColorOverrideOptions,
    tags: ['test', 'colors'],
  },
  {
    data: simpleBarCenteredLegendData,
    options: simpleBarCenteredLegendOptions,
    tags: ['test', 'legend'],
  },
  {
    data: simpleBarData,
    options: simpleBarCustomLegendOrderOptions,
    tags: ['test', 'legend'],
  },
  {
    options: simpleBarAdditionalLegendItemsOptions,
    data: simpleBarData,
    tags: ['test', 'legend'],
  },
  {
    options: simpleBarTurkishLocaleOptions,
    data: simpleBarLocaleData,
    tags: ['locale'],
  },
  {
    options: simpleBarArabicLocaleOptions,
    data: simpleBarLocaleData,
    tags: ['locale'],
  },
  {
    options: simpleBarIranianLocaleOptions,
    data: simpleBarLocaleData,
    tags: ['locale'],
  },
  {
    options: simpleBarJapaneseLocaleOptions,
    data: simpleBarLocaleData,
    tags: ['test', 'locale'],
  },
  {
    options: simpleBarHindiLocaleOptions,
    data: simpleBarLocaleData,
    tags: ['locale'],
  },
  {
    options: simpleBarBanglaLocaleOptions,
    data: simpleBarLocaleData,
    tags: ['locale'],
  },
  {
    options: simpleHorizontalBarLongLabelOptions,
    data: simpleHorizontalBarLongLabelData,
    tags: ['test', 'truncation'],
  },
  {
    options: simpleHorizontalBarEmptyStateOptions,
    data: noData,
    tags: ['empty'],
  },
  {
    options: simpleHorizontalBarSkeletonOptions,
    data: noData,
    tags: ['skeleton'],
  },
]

// ── Grouped bar ───────────────────────────────────────────────────────────────

export const chartTypesGrouped: ChartTypes = {
  vanilla: 'GroupedBarChart',
  svelte: 'BarChartGrouped',
  react: 'GroupedBarChart',
  angular: ['GroupedBarChartComponent', 'ibm-grouped-bar-chart'],
  vue: 'CcvGroupedBarChart',
}

// Grouped bar with pre-selected groups
const groupedBarSelectedGroupsOptions: BarChartOptions = {
  title: 'Pre-selected groups (grouped bar)',
  data: {
    selectedGroups: ['Dataset 1', 'Dataset 3'],
  },
  axes: {
    left: { mapsTo: 'value' },
    bottom: { scaleType: ScaleTypes.LABELS, mapsTo: 'key' },
  },
  height: '400px',
}

// Vertical grouped discrete
const groupedBarOptions: BarChartOptions = {
  title: 'Vertical grouped bar (discrete)',
  axes: {
    left: { mapsTo: 'value' },
    bottom: { scaleType: ScaleTypes.LABELS, mapsTo: 'key' },
  },
  height: '400px',
}

// Grouped bar – preserveSpaceForMissingBars=false (compact)
const groupedBarCompactOptions: BarChartOptions = {
  title: 'Grouped bar (preserveSpaceForMissingBars=false)',
  axes: {
    left: { mapsTo: 'value' },
    bottom: { scaleType: ScaleTypes.LABELS, mapsTo: 'key' },
  },
  bars: { preserveSpaceForMissingBars: false },
  height: '400px',
}

// Vertical grouped time series
const groupedBarTimeSeriesOptions: BarChartOptions = {
  title: 'Vertical grouped bar (time series)',
  axes: {
    left: { mapsTo: 'value' },
    bottom: { mapsTo: 'date', scaleType: ScaleTypes.TIME },
  },
  height: '400px',
}

// Horizontal grouped time series
const groupedBarHorizontalTimeSeriesOptions: BarChartOptions = {
  title: 'Horizontal grouped bar (time series)',
  axes: {
    left: { mapsTo: 'date', scaleType: ScaleTypes.TIME },
    bottom: { mapsTo: 'value' },
  },
  height: '400px',
}

// Vertical grouped time series (dense data)
const groupedBarTimeSeriesDenseOptions: BarChartOptions = {
  title: 'Vertical grouped bar (time series – dense data)',
  axes: {
    left: { mapsTo: 'value' },
    bottom: { mapsTo: 'date', scaleType: ScaleTypes.TIME },
  },
  height: '400px',
}

// Grouped bar – empty state
const groupedBarEmptyStateOptions: BarChartOptions = {
  title: 'Vertical grouped bar (empty state)',
  axes: {
    left: {},
    bottom: { scaleType: ScaleTypes.LABELS },
  },
  height: '400px',
}

// Grouped bar – skeleton
const groupedBarSkeletonOptions: BarChartOptions = {
  title: 'Vertical grouped bar (skeleton)',
  axes: {
    left: {},
    bottom: { scaleType: ScaleTypes.LABELS },
  },
  data: { loading: true },
  height: '400px',
}

// Horizontal grouped – empty state
const groupedHorizontalBarEmptyStateOptions: BarChartOptions = {
  title: 'Horizontal grouped bar (empty state)',
  axes: {
    left: { scaleType: ScaleTypes.LABELS },
    bottom: {},
  },
  height: '400px',
}

// Horizontal grouped – skeleton
const groupedHorizontalBarSkeletonOptions: BarChartOptions = {
  title: 'Horizontal grouped bar (skeleton)',
  axes: {
    left: { scaleType: ScaleTypes.LABELS },
    bottom: {},
  },
  data: { loading: true },
  height: '400px',
}

// Horizontal grouped discrete
const groupedHorizontalBarOptions: BarChartOptions = {
  title: 'Horizontal grouped bar (discrete)',
  axes: {
    left: { scaleType: ScaleTypes.LABELS, mapsTo: 'key' },
    bottom: { mapsTo: 'value' },
  },
  height: '400px',
}

// ── Grouped bar data ──────────────────────────────────────────────────────────

const groupedHorizontalBarData: ChartTabularData = groupedBarData
const groupedBarSelectedGroupsData: ChartTabularData = groupedBarData

export const examplesGrouped: Example[] = [
  {
    options: groupedBarSelectedGroupsOptions,
    data: groupedBarSelectedGroupsData,
    tags: ['test', 'legend'],
  },
  {
    options: groupedBarOptions,
    data: groupedBarData,
    tags: ['test'],
  },
  {
    options: groupedBarCompactOptions,
    data: groupedBarCompactData,
    tags: ['test', 'compact'],
  },
  {
    options: groupedBarTimeSeriesOptions,
    data: groupedBarTimeSeriesData,
    tags: ['test'],
  },
  {
    options: groupedBarTimeSeriesDenseOptions,
    data: groupedBarTimeSeriesDenseData,
  },
  {
    options: groupedBarEmptyStateOptions,
    data: noData,
    tags: ['empty'],
  },
  {
    options: groupedBarSkeletonOptions,
    data: noData,
    tags: ['skeleton'],
  },
  {
    options: groupedHorizontalBarOptions,
    data: groupedHorizontalBarData,
    tags: ['test'],
  },
  {
    options: groupedBarHorizontalTimeSeriesOptions,
    data: groupedBarTimeSeriesData,
    tags: ['test'],
  },
  {
    options: groupedHorizontalBarEmptyStateOptions,
    data: noData,
    tags: ['empty'],
  },
  {
    options: groupedHorizontalBarSkeletonOptions,
    data: noData,
    tags: ['skeleton'],
  },
]

// ── Stacked bar ───────────────────────────────────────────────────────────────

export const chartTypesStacked: ChartTypes = {
  vanilla: 'StackedBarChart',
  svelte: 'BarChartStacked',
  react: 'StackedBarChart',
  angular: ['StackedBarChartComponent', 'ibm-stacked-bar-chart'],
  vue: 'CcvStackedBarChart',
}

const stackedBarOptions: BarChartOptions = {
  title: 'Vertical stacked bar (discrete)',
  axes: {
    left: { mapsTo: 'value', stacked: true },
    bottom: { mapsTo: 'key', scaleType: ScaleTypes.LABELS },
  },
  height: '400px',
}

const stackedBarAlwaysRulerTooltipOptions: BarChartOptions = {
  title: 'Stacked bar (tooltip.alwaysShowRulerTooltip=true)',
  axes: {
    left: { mapsTo: 'value', stacked: true },
    bottom: { mapsTo: 'key', scaleType: ScaleTypes.LABELS },
  },
  tooltip: { alwaysShowRulerTooltip: true },
  height: '400px',
}

const stackedBarNegativeOptions: BarChartOptions = {
  title: 'Vertical stacked bar (divergent)',
  axes: {
    left: { mapsTo: 'value', stacked: true },
    bottom: { mapsTo: 'key', scaleType: ScaleTypes.LABELS },
  },
  height: '400px',
}

const stackedHorizontalBarOptions: BarChartOptions = {
  title: 'Horizontal stacked bar (discrete)',
  axes: {
    left: { scaleType: ScaleTypes.LABELS },
    bottom: { stacked: true },
  },
  height: '400px',
}

const stackedBarTimeSeriesOptions: BarChartOptions = {
  title: 'Vertical stacked bar (time series)',
  axes: {
    left: { mapsTo: 'value', stacked: true },
    bottom: { mapsTo: 'date', scaleType: ScaleTypes.TIME },
  },
  height: '400px',
}

const stackedBarShortIntervalTimeSeriesOptions: BarChartOptions = {
  title: 'Vertical stacked bar (short interval time series)',
  axes: {
    left: { mapsTo: 'value', stacked: true },
    bottom: { mapsTo: 'date', scaleType: ScaleTypes.TIME },
  },
  height: '400px',
}

const stackedHorizontalBarTimeSeriesOptions: BarChartOptions = {
  title: 'Horizontal stacked bar (time series)',
  axes: {
    left: { scaleType: ScaleTypes.TIME },
    bottom: { stacked: true },
  },
  height: '400px',
}

const stackedBarEmptyStateOptions: BarChartOptions = {
  title: 'Vertical stacked bar (empty state)',
  axes: {
    left: {},
    bottom: { scaleType: ScaleTypes.LABELS },
  },
  height: '400px',
}

const stackedBarSkeletonOptions: BarChartOptions = {
  title: 'Vertical stacked bar (skeleton)',
  axes: {
    left: {},
    bottom: { scaleType: ScaleTypes.LABELS },
  },
  data: { loading: true },
  height: '400px',
}

const stackedHorizontalBarEmptyStateOptions: BarChartOptions = {
  title: 'Horizontal stacked bar (empty state)',
  axes: {
    left: { scaleType: ScaleTypes.LABELS },
    bottom: {},
  },
  height: '400px',
}

const stackedHorizontalBarSkeletonOptions: BarChartOptions = {
  title: 'Horizontal stacked bar (skeleton)',
  axes: {
    left: { scaleType: ScaleTypes.LABELS },
    bottom: {},
  },
  data: { loading: true },
  height: '400px',
}

// ── Stacked bar data ──────────────────────────────────────────────────────────

const stackedHorizontalBarData: ChartTabularData = stackedBarData
const stackedHorizontalBarTimeSeriesData: ChartTabularData = stackedBarTimeSeriesData

export const examplesStacked: Example[] = [
  {
    options: stackedBarOptions,
    data: stackedBarData,
    tags: ['test'],
  },
  {
    options: stackedBarAlwaysRulerTooltipOptions,
    data: stackedBarData,
    tags: ['test'],
  },
  {
    options: stackedBarNegativeOptions,
    data: stackedBarNegativeData,
    tags: ['test'],
  },
  {
    options: stackedBarTimeSeriesOptions,
    data: stackedBarTimeSeriesData,
    tags: ['test'],
  },
  {
    options: stackedBarShortIntervalTimeSeriesOptions,
    data: stackedBarShortIntervalTimeSeriesData,
    tags: ['test'],
  },
  {
    options: stackedBarEmptyStateOptions,
    data: [],
    tags: ['empty'],
  },
  {
    options: stackedBarSkeletonOptions,
    data: [],
    tags: ['skeleton'],
  },
  {
    options: stackedHorizontalBarOptions,
    data: stackedHorizontalBarData,
    tags: ['test'],
  },
  {
    options: stackedHorizontalBarTimeSeriesOptions,
    data: stackedHorizontalBarTimeSeriesData,
    tags: ['test'],
  },
  {
    options: stackedHorizontalBarEmptyStateOptions,
    data: [],
    tags: ['empty'],
  },
  {
    options: stackedHorizontalBarSkeletonOptions,
    data: [],
    tags: ['skeleton'],
  },
]
