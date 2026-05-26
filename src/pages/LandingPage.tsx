/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import OnboardingLayout from '../layouts/OnboardingLayout'
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()
  const onClick = (name: string) => {
    if (name === 'Admin') {
      navigate('/adminlogin')
    } else if (name === 'Chef') {
      navigate('/cheflogin')
    } else {
      navigate('/foodielogin')
    }
  }

  const buttonArray = [{ name: 'Admin' }, { name: 'Chef' }, { name: 'Foodie' }]

  const actualPageMarkup = (
    <Box mx={4} my={4}>
      <Stack direction='column' justifyContent='space-evenly' alignItems='center' spacing={2}>
        <Typography color='#919EAB' variant='h5' display='inline' sx={{ fontWeight: 'bold' }}>
          Login as
        </Typography>
        {buttonArray.map((item: any, index: number) => (
          <Button
            key={index}
            variant='contained'
            sx={{
              width: '50%',
              height: '50px',
              borderRadius: '25px',
              bgcolor: '#FC6011',
              '&:hover': {
                backgroundColor: '#FC6011',
              },
            }}
            onClick={() => onClick(item.name)}
          >
            <Typography variant='h6' sx={{ textTransform: 'none', fontWeight: 'bold' }}>
              {item.name}
            </Typography>
          </Button>
        ))}
      </Stack>
    </Box>
  )

  return (
    <Container maxWidth='xl'>
      <OnboardingLayout>{actualPageMarkup}</OnboardingLayout>
    </Container>
  )
}
