import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes, chartTypesStacked } from '../data/carboncharts/area'
import { areaExamples, areaStackedExamples, type AreaExample } from './areaExamples'

function ExampleGroup({
  engine,
  list,
  chartClass,
}: {
  engine: ExampleEngine
  list: AreaExample[]
  chartClass: string
}) {
  return (
    <>
      {list.map(({ variant, carbonExample, unsupported, showLoading }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="area"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartClass}
          unsupported={unsupported?.[engine]}
          showLoading={showLoading}
        />
      ))}
    </>
  )
}

/**
 * Every example from the Carbon Charts Area page, in the same order: the "Standard" examples, then
 * the "Stacked" ones. Both engine tabs of the Area page render this list.
 */
export function AreaExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <Tabs>
      <TabList aria-label="Area chart types">
        <Tab>Standard</Tab>
        <Tab>Stacked</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>
          <ExampleGroup engine={engine} list={areaExamples} chartClass={chartTypes.vanilla} />
        </TabPanel>
        <TabPanel>
          <p className="chart-page__overview">
            Stacked area charts are useful for comparing proportional contributions within a
            category. They plot the relative value that each data series contributes to the total.
          </p>
          <ExampleGroup
            engine={engine}
            list={areaStackedExamples}
            chartClass={chartTypesStacked.vanilla}
          />
        </TabPanel>
      </TabPanels>
    </Tabs>
  )
}
