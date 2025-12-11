'use client'
import React from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import CardHeader from '@/components/shared/CardHeader'
import { leadsUserOverview } from '@/utils/fackData/userOverview'
import { leadsOverviewChartOptions } from '@/utils/chartsLogic/leadsOverviewChartOptions'
import CardLoader from '@/components/shared/CardLoader'
import useCardTitleActions from '@/hooks/useCardTitleActions'
const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

const LeadsOverviewChart = ({ chartHeight, isFooterShow }) => {
    const { refreshKey, isRemoved, isExpanded, handleRefresh, handleExpand, handleDelete } = useCardTitleActions();

    if (isRemoved) {
        return null;
    }
   
}

export default LeadsOverviewChart
