import { type DonutChartOptions, type ChartTabularData, Alignments } from '@carbon/charts'
import { pieData, pieDataMapsTo } from './pie'
import type { ChartTypes, Example } from './types'

const vanilla = 'DonutChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['DonutChartComponent', 'ibm-donut-chart'],
  vue: `Ccv${vanilla}`,
}

const donutOptions: DonutChartOptions = {
  title: 'Donut',
  resizable: true,
  legend: {
    position: 'left',
    truncation: {
      type: 'none',
    },
  },
  donut: {
    center: {
      label: 'Browsers',
    },
  },
  height: '400px',
}

const donutCenteredOptions: DonutChartOptions = {
  title: 'Donut (centered)',
  resizable: true,
  legend: {
    position: 'right',
    truncation: {
      type: 'none',
    },
  },
  donut: {
    center: {
      label: 'Browsers',
    },
    alignment: Alignments.CENTER,
  },
  height: '400px',
}

const donutMapsToOptions: DonutChartOptions = {
  title: 'Donut (value maps to count)',
  resizable: true,
  pie: {
    valueMapsTo: 'count',
  },
  height: '400px',
}

const donutEmptyStateOptions: DonutChartOptions = {
  title: 'Donut (empty state)',
  resizable: true,
  donut: {
    center: {
      label: 'Browsers',
    },
  },
  height: '400px',
}

const donutSkeletonOptions: DonutChartOptions = {
  title: 'Donut (skeleton)',
  resizable: true,
  donut: {
    center: {
      label: 'Browsers',
    },
  },
  data: {
    loading: true,
  },
  height: '400px',
}

const noData: ChartTabularData = []

export const donutExample: Example = { options: donutOptions, data: pieData, tags: ['test'] }
export const donutCenteredExample: Example = {
  options: donutCenteredOptions,
  data: pieData,
  tags: ['test'],
}
export const donutValueMapsToExample: Example = {
  options: donutMapsToOptions,
  data: pieDataMapsTo,
  tags: ['test'],
}
export const donutEmptyStateExample: Example = { options: donutEmptyStateOptions, data: noData }
export const donutSkeletonExample: Example = { options: donutSkeletonOptions, data: noData }

export const examples: Example[] = [
  donutExample,
  donutCenteredExample,
  donutValueMapsToExample,
  donutEmptyStateExample,
  donutSkeletonExample,
]
