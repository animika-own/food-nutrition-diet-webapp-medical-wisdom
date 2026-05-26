import { Box, Card, CardContent, Container, Divider, Grid, Stack, Typography } from '@mui/material'
import React from 'react'

export default function UserDetails() {
  const userFName = localStorage.getItem('firstName')
  const userLName = localStorage.getItem('lastName')
  const userEmail = localStorage.getItem('email')
  const userDetailsMarkup = (
    <Box pt={4}>
      <Card>
        <CardContent>
          <Stack
            direction='column'
            justifyContent='flex-start'
            alignItems='stretch'
            spacing={2}
            sx={{ pt: 2 }}
          >
            <Grid
              container
              direction='row'
              justifyContent='flex-start'
              alignItems='flex-start'
              spacing={2}
            >
              <Grid item xs={4} sm={4} md={4} lg={4}>
                <Typography id='fName' variant='h6' sx={{ fontWeight: 'bold' }}>
                  First Name:
                </Typography>
              </Grid>
              <Grid item xs={8} sm={8} md={8} lg={8}>
                <Typography variant='h6'>
                  {userFName}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Divider />
              </Grid>
              <Grid item xs={4} sm={4} md={4} lg={4}>
                <Typography id='lName' variant='h6' sx={{ fontWeight: 'bold' }}>
                  Last Name:
                </Typography>
              </Grid>
              <Grid item xs={8} sm={8} md={8} lg={8}>
                <Typography variant='h6'>
                  {userLName}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Divider />
              </Grid>
              <Grid item xs={4} sm={4} md={4} lg={4}>
                <Typography id='email' variant='h6' sx={{ fontWeight: 'bold' }}>
                  Email:
                </Typography>
              </Grid>
              <Grid item xs={8} sm={8} md={8} lg={8}>
                <Typography variant='h6'>
                  {userEmail}
                </Typography>
              </Grid>
            </Grid>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
  return (
    <Box>
      <Container maxWidth='xl' sx={{ mt: 3 }}>
        <Typography variant='h5' sx={{ fontWeight: 'bold' }}>User Details</Typography>
        {userDetailsMarkup}
      </Container>
    </Box>
  )
}
