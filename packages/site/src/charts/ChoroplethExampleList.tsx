import React from 'react'
import * as echarts from 'echarts'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/choropleth'
import { worldGeoJson } from '../data/geo/world'
import { choroplethExamples } from './choroplethExamples'

// The ECharts `map` series needs the boundaries registered once under the name the preset uses.
echarts.registerMap('world', worldGeoJson as unknown as Parameters<typeof echarts.registerMap>[1])

/**
 * Every example from the Carbon Charts Choropleth page, in the same order. Both tabs of the
 * Choropleth page render this list.
 */
export function ChoroplethExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {choroplethExamples.map(({ variant, carbonExample, unsupported }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="choropleth"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
          stackblitz={false}
        />
      ))}
    </>
  )
}
