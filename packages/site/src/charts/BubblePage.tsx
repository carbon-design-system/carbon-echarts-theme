import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import BubbleMdx from '../content/bubble.mdx'
import BubbleEchartsNotesMdx from '../content/bubble.echarts.mdx'
import BubbleSemioticNotesMdx from '../content/bubble.semiotic.mdx'
import { BubbleExampleList } from './BubbleExampleList'
import { BubbleSemioticTab } from './BubbleSemioticTab'

export function BubblePage() {
  return (
    <ChartPage
      title="Bubble"
      description="Show three-dimensional relationships using x, y position and circle size."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<BubbleMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Bubble chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <BubbleEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="bubble-echarts">
                <BubbleExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <BubbleSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="bubble-semiotic">
                <BubbleSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
