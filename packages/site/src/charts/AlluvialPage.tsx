import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import AlluvialMdx from '../content/alluvial.mdx'
import AlluvialEchartsNotesMdx from '../content/alluvial.echarts.mdx'
import AlluvialSemioticNotesMdx from '../content/alluvial.semiotic.mdx'
import { AlluvialExampleList } from './AlluvialExampleList'
import { AlluvialSemioticTab } from './AlluvialSemioticTab'

export function AlluvialPage() {
  return (
    <ChartPage
      title="Alluvial / Sankey"
      description="Visualize flows and redistribution between nodes."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<AlluvialMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Alluvial chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <AlluvialEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="alluvial-echarts">
                <AlluvialExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <AlluvialSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="alluvial-semiotic">
                <AlluvialSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
