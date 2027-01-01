import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import BarMdx from '../content/bar.mdx'
import BarEchartsNotesMdx from '../content/bar.echarts.mdx'
import BarSemioticNotesMdx from '../content/bar.semiotic.mdx'
import { BarExampleList } from './BarExampleList'
import { BarSemioticTab } from './BarSemioticTab'

export function BarPage() {
  return (
    <ChartPage
      title="Bar"
      description="Compare values across discrete categories."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<BarMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Bar chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <BarEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="bar-echarts">
                <BarExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <BarSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="bar-semiotic">
                <BarSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
