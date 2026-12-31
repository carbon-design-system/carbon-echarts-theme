import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/bubble'
import { bubbleExamples } from './bubbleExamples'

/**
 * Every example from the Carbon Charts Bubble page, in the same order. Both tabs of the
 * Bubble page render this list.
 */
export function BubbleExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {bubbleExamples.map(({ variant, carbonExample, unsupported, showLoading }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="bubble"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
          showLoading={showLoading}
        />
      ))}
    </>
  )
}
