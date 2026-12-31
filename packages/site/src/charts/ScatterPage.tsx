import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import ScatterMdx from '../content/scatter.mdx'
import ScatterEchartsNotesMdx from '../content/scatter.echarts.mdx'
import ScatterSemioticNotesMdx from '../content/scatter.semiotic.mdx'
import { ScatterExampleList } from './ScatterExampleList'
import { ScatterSemioticTab } from './ScatterSemioticTab'

export function ScatterPage() {
  return (
    <ChartPage
      title="Scatter"
      description="Explore correlation between two continuous variables."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<ScatterMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Scatter chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <ScatterEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="scatter-echarts">
                <ScatterExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <ScatterSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="scatter-semiotic">
                <ScatterSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
