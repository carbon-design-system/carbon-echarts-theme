import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/boxplot'
import { boxplotExamples } from './boxplotExamples'

/**
 * Every example from the Carbon Charts Boxplot page, in the same order.
 * Both tabs of the Boxplot page render this list.
 */
export function BoxplotExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {boxplotExamples.map(({ variant, carbonExample }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="boxplot"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
        />
      ))}
    </>
  )
}
