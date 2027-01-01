import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes, chartTypesGrouped, chartTypesStacked } from '../data/carboncharts/bar'
import {
  barExamples,
  barExtras,
  barGroupedExamples,
  barStackedExamples,
  type BarExample,
  type BarExtra,
} from './barExamples'

function Examples({
  engine,
  examples,
  extras,
  chartClass,
}: {
  engine: ExampleEngine
  examples: BarExample[]
  extras: BarExtra[]
  chartClass: string
}) {
  return (
    <>
      {examples.map(({ variant, carbonExample, unsupported, showLoading }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="bar"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartClass}
          unsupported={unsupported?.[engine]}
          showLoading={showLoading}
        />
      ))}
      {extras.length > 0 && (
        <>
          <div className="chart-page__overview">
            <h2>Additional examples</h2>
            <p>These examples have no place on the Carbon Charts Bar page.</p>
          </div>
          {extras.map(({ variant, title, height, carbonExample }) => (
            <ExampleEmbed
              key={variant}
              engine={engine}
              title={title}
              example="bar"
              variant={variant}
              carbonExample={carbonExample}
              chartClass={chartClass}
              extended={!carbonExample}
              height={height}
            />
          ))}
        </>
      )}
    </>
  )
}

/**
 * Every example from the three tabs of the Carbon Charts Bar page ("Vertical & Horizontal",
 * "Grouped", "Stacked"), in the same order, followed by each tab's extras. Both engine tabs of
 * the Bar page render this list.
 */
export function BarExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <Tabs>
      <TabList aria-label={`Bar chart variants (${engine})`}>
        <Tab>Vertical &amp; Horizontal</Tab>
        <Tab>Grouped</Tab>
        <Tab>Stacked</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>
          <Examples
            engine={engine}
            examples={barExamples}
            extras={barExtras[engine].simple}
            chartClass={chartTypes.vanilla}
          />
        </TabPanel>
        <TabPanel>
          <Examples
            engine={engine}
            examples={barGroupedExamples}
            extras={barExtras[engine].grouped}
            chartClass={chartTypesGrouped.vanilla}
          />
        </TabPanel>
        <TabPanel>
          <Examples
            engine={engine}
            examples={barStackedExamples}
            extras={barExtras[engine].stacked}
            chartClass={chartTypesStacked.vanilla}
          />
        </TabPanel>
      </TabPanels>
    </Tabs>
  )
}
