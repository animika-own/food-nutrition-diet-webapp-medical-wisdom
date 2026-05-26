import { Helmet } from 'react-helmet-async'
import { Container, Typography, Grid, useTheme } from '@mui/material'
// sections
import BMICalculator from '../sections/@dashboard/app/BmiCalculator'
import React from 'react'
// import FoodHabitTrack from 'sections/@dashboard/app/FoodHabitTrack'
import BMIChart from '../sections/@dashboard/app/BMIChart'
import MWPageTitle from '../components/MWPageTitle'

// ----------------------------------------------------------------------

export default function DashboardAppPage() {
  const theme = useTheme()

  return (
    <>
      <Helmet>
        <title> Dashboard | foodWISDOM</title>
      </Helmet>

      <Container maxWidth='xl'>
        <MWPageTitle backButton={true} title={'Body Mass Index (B.M.I)'} />

        <Grid
          container
          direction='row'
          justifyContent='space-around'
          alignItems='center'
          sx={{ marginTop: '25px' }}
        >
          <Grid item xs={12} sm={4} md={4} lg={4} xl={4}>
            <Typography variant='h5' style={{ marginBottom: '5px', color: 'GrayText' }}>
              BMI Calculator
            </Typography>
            <BMICalculator />
          </Grid>
          {/* <Grid item xs={12} sm={4} md={4} lg={4} xl={4}>
              <Typography variant='h5'>Track Food Habit</Typography>
              <FoodHabitTrack />
            </Grid> */}

          <Grid item xs={12} sm={4} md={4} lg={4} xl={4}>
            <Typography variant='h5' style={{ marginBottom: '5px', color: 'GrayText' }}>
              BMI Chart
            </Typography>
            <BMIChart
              chartData={[
                { label: 'Normal Weight', value: 76 },
                { label: 'Grade I Obesity', value: 430 },
                { label: 'Grade II Obesity', value: 430 },
                { label: 'Grade III Obesity', value: 230 },
                { label: 'Overweight', value: 305 },
              ]}
              chartColors={[
                theme.palette.success.main,
                theme.palette.primary.main,
                theme.palette.secondary.dark,
                theme.palette.warning.main,
                theme.palette.error.main,
              ]}
            />
          </Grid>
        </Grid>
      </Container>
    </>
  )
}