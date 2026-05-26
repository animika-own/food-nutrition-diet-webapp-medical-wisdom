/* eslint-disable @typescript-eslint/no-explicit-any */
import PropTypes from 'prop-types'
import ReactApexChart from 'react-apexcharts'

// @mui
import { useTheme, styled } from '@mui/material/styles'
// utils
import useChart from '../../../components/chart/useChart'
import React from 'react'
import { Card, CardHeader } from '@mui/material'
// components

// ----------------------------------------------------------------------

const CHART_HEIGHT = 320
const LEGEND_HEIGHT = 70

const StyledChartWrapper = styled('div')(({ theme }) => ({
  height: CHART_HEIGHT,
  '& .apexcharts-canvas svg': { height: CHART_HEIGHT },
  '& .apexcharts-canvas svg,.apexcharts-canvas foreignObject': {
    overflow: 'visible',
  },
  '& .apexcharts-legend': {
    height: LEGEND_HEIGHT,
    alignContent: 'center',
    position: 'relative !important',
    borderTop: `solid 1px ${theme.palette.divider}`,
    top: `calc(${CHART_HEIGHT - LEGEND_HEIGHT}px) !important`,
  },
}))

// ----------------------------------------------------------------------

BMIChart.propTypes = {
  title: PropTypes.string,
  chartColors: PropTypes.arrayOf(PropTypes.string),
  chartData: PropTypes.array,
}

export default function BMIChart({title, chartColors, chartData }: any) {
  const theme = useTheme()

  const chartLabels = chartData.map((i: any) => i.label)

  const chartSeries = chartData.map((i: any) => i.value)

  const chartOptions = useChart({
    colors: chartColors,
    labels: chartLabels,
    stroke: { colors: [theme.palette.background.paper] },
    legend: { floating: true, horizontalAlign: 'center' },
    dataLabels: { enabled: true, dropShadow: { enabled: false } },
    plotOptions: {
      pie: { donut: { labels: { show: false } } },
    },
  })

  return (
    <Card sx={{height:'45vh', width:'60vh'}}>
      <CardHeader title={title}/>
    <StyledChartWrapper dir='ltr'>
      <ReactApexChart type='pie' series={chartSeries} options={chartOptions} height={270}  />
    </StyledChartWrapper>
    </Card>
  )
}
