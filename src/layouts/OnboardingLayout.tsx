import React, { FC, ReactNode, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Alert, AlertColor, Box, Card, Grid, Link, Snackbar } from '@mui/material'
import LoginScreen from '../images/healthyfood.svg'
import logo from '../images/icon.svg'
import { useAppSelector } from '../reduxStore/hooks'

interface OnboardingLayoutProps {
  children?: ReactNode
}
const OnboardingLayout: FC<OnboardingLayoutProps> = ({ children }) => {
  const otpGeneration = useAppSelector((state) => state.otpGenerate)
  const [otpMsg, setOtpMsg] = useState('')
  const [otpStatus, setOtpStatus] = useState<AlertColor>('success')

  const closeSuccessBanner = () => {
    setOtpMsg('')
  }
  const OTPText = otpMsg ? (
    <Snackbar
      open={otpMsg === '' ? false : true}
      autoHideDuration={3000}
      onClose={closeSuccessBanner}
    >
      <Alert variant='filled' severity={otpStatus} onClose={() => closeSuccessBanner()}>
        {otpMsg}
      </Alert>
    </Snackbar>
  ) : (
    ''
  )
  useEffect(() => {
    if (otpGeneration?.response?.message !== undefined) {
      setOtpMsg(otpGeneration?.response?.message)
      setOtpStatus('success')
    }
    if (otpGeneration?.error !== '') {
      setOtpMsg(otpGeneration?.error)
      setOtpStatus('error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpGeneration])

  return (
    <Grid
      container
      direction='row'
      justifyContent='space-between'
      alignItems='center'
      spacing={3}
      sx={{ height: '80vh', marginTop: '9px' }}
    >
      <Grid
        item
        container
        sm={6}
        md={6}
        lg={6}
        xl={8}
        direction='column'
        alignItems='center'
        justifyContent='space-between'
        sx={{
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Box>
          <img
            src={LoginScreen}
            alt=''
            width='100%'
            height='100%'
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        </Box>
        <Box>{OTPText}</Box>
      </Grid>
      <Grid item xs={12} sm={6} md={6} lg={6} xl={4}>
        <Card style={{ maxWidth: '500px' }}>
          <Link underline='none' display='flex' justifyContent='center' alignItems='center'>
            <img src={logo} alt='Logo' height='200' />
          </Link>
          {children}
        </Card>
      </Grid>
    </Grid>
  )
}

OnboardingLayout.propTypes = {
  children: PropTypes.node,
}

export default OnboardingLayout
