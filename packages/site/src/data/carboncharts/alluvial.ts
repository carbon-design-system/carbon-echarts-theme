import type { AlluvialChartOptions } from '@carbon/charts'
import type { ChartTypes, Example } from './types'
import {
  alluvialNodes,
  alluvialData as data,
  alluvialMultipleCategoriesNodes,
  alluvialMultipleCategoriesData as dataMultipleCategories,
  alluvialMonochromeNodes,
  alluvialMonochromeData as dataMonochrome,
  alluvialAlignedNodes,
  alluvialAlignedData as dataAligned,
} from '../datasets/alluvial'
import {
  red60,
  yellow50,
  green60,
  magenta50,
  teal40,
  cyan50,
  purple50,
  teal50,
  red50,
  magenta60,
  green30,
} from '@carbon/colors'

const vanilla = 'AlluvialChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['AlluvialChartComponent', 'ibm-alluvial-chart'],
  vue: `Ccv${vanilla}`,
}

const options: AlluvialChartOptions = {
  title: 'Basic',
  alluvial: {
    nodes: alluvialNodes,
  },
  height: '600px',
}

const optionsGradient: AlluvialChartOptions = {
  ...options,
  title: 'Gradient',
  color: {
    scale: {
      Cards: red60,
      'About Modal': yellow50,
      'Create Flow': green60,
      'Page Header': magenta50,
      Notifications: teal40,
      'Data and AI, AI Apps': cyan50,
      'Data and AI, Info Architecture': purple50,
      Security: teal50,
      Automation: red50,
      'Public Cloud': green60,
    },
    gradient: {
      enabled: true,
    },
  },
  height: '600px',
}

const optionsMultipleCategories: AlluvialChartOptions = {
  title: 'Multiple Categories',
  alluvial: {
    nodes: alluvialMultipleCategoriesNodes,
  },
  height: '400px',
}

const optionsMonochrome: AlluvialChartOptions = {
  title: 'Monochrome with Custom Node Padding',
  alluvial: {
    nodes: alluvialMonochromeNodes,
    monochrome: true,
    nodePadding: 33,
  },
  height: '400px',
}

const optionsAligned: AlluvialChartOptions = {
  title: 'Aligned Nodes',
  alluvial: {
    nodes: alluvialAlignedNodes,
    nodeAlignment: 'left',
  },
  height: '400px',
}

const optionsCustomColors: AlluvialChartOptions = {
  ...options,
  title: 'Custom Colors',
  color: {
    scale: {
      A: magenta60,
      B: teal40,
      C: green30,
    },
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
    options: optionsGradient,
    tags: ['test'],
  },
  {
    data: dataMultipleCategories,
    options: optionsMultipleCategories,
    tags: ['test'],
  },
  {
    data: dataMonochrome,
    options: optionsMonochrome,
    tags: ['test', 'colors'],
  },
  {
    data: dataAligned,
    options: optionsAligned,
    tags: ['test'],
  },
  {
    data,
    options: optionsCustomColors,
    tags: ['test', 'colors'],
  },
]
