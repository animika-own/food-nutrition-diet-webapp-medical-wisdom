import * as React from 'react'
import { Box, Typography, Button, CircularProgress, Grid } from '@mui/material'
import ResponseBanner from '../../../../../components/ReponseBanner'
import MWTextField from '../../../../../components/MWTextField'
import { useAppSelector } from '../../../../../reduxStore/hooks'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../../../../../reduxStore/store'
import { Otp } from '../../../../../reduxStore/otpGeneration/otpGenerateSlice'
import { OtpGenerateBody } from '../../../../../reduxStore/otpGeneration/Model'

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updatedDataState: any
  loadingState: boolean
  bannerState: boolean
  responseStatus: number
  responseMsg: string
  responseErrorMsg: string
}

export default function OtpGeneration({
  bannerState,
  responseStatus,
  responseMsg,
  responseErrorMsg,
}: Props) {
  const dispatch = useDispatch<AppDispatch>()

  const [email, setEmail] = React.useState('')
  const [errorEmailorphn, setErrorEmailOrPhn] = React.useState('')

  const otpBody = {
    email: email.toLowerCase(),
  } as OtpGenerateBody

  const handleEmail = () => {
    if (email === '') {
      setErrorEmailOrPhn('Email or phone number is empty')
    } else {
      setErrorEmailOrPhn('')
      dispatch(Otp(otpBody))
    }
  }

  function isValidEmail(email: string) {
    return /\S+@\S+\.\S+/.test(email)
  }

  function isValidPhone(phone: string) {
    return /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(phone)
  }

  const otpGeneration = useAppSelector((state) => state.otpGenerate)

  return (
    <Box my={4}>
      <MWTextField
        fullWidth
        size='medium'
        value={email}
        error={errorEmailorphn !== '' ? true : false}
        label='Email or Phone number'
        placeholder='Please enter email or phone number'
        id='username'
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setEmail(event.target.value)

          if (!(isValidEmail(event.target.value) || isValidPhone(event.target.value))) {
            setErrorEmailOrPhn('Please enter valid email or phone number')
          } else {
            setErrorEmailOrPhn('')
          }
        }}
        helperText={
          errorEmailorphn === '' ? 'Please provide email or phone number' : errorEmailorphn
        }
        inputProps={{
          maxLength: email.includes('@') || !!isNaN(+email) ? 100 : 10,
          minLength: email.includes('@') || !!isNaN(+email) ? 6 : 10,
        }}
        InputProps={{
          style: {
            height: '50px',
            borderRadius: '25px',
          },
        }}
      />
      <Button
        type='submit'
        fullWidth
        variant='contained'
        size='large'
        onClick={handleEmail}
        disabled={
          !otpGeneration.loading && otpGeneration?.response?.message === undefined
            ? false
            : !otpGeneration.loading &&
              (otpGeneration?.response?.message === undefined ||
                otpGeneration?.response?.message !== '')
            ? true
            : otpGeneration.loading &&
              (otpGeneration?.response?.message === undefined ||
                otpGeneration?.response?.message !== '')
            ? true
            : otpGeneration.loading &&
              (otpGeneration?.response?.message === undefined ||
                otpGeneration?.response?.message === '')
            ? true
            : false
        }
        sx={{
          width: '100%',
          height: '40px',
          borderRadius: '20px',
          bgcolor: '#FC6011',
          '&:hover': {
            backgroundColor: '#FC6011',
          },
        }}
      >
        <Grid container direction='row' justifyContent='center' alignItems='center'>
          {otpGeneration.loading && otpGeneration?.response?.message === undefined ? (
            <Grid item>
              <CircularProgress color='inherit' size={20} />
            </Grid>
          ) : (
            <Grid item>
              <Typography style={{ textTransform: 'none' }}>Send OTP</Typography>
            </Grid>
          )}
        </Grid>
      </Button>
      <ResponseBanner
        bannerState={bannerState}
        responseStatus={responseStatus}
        responseMsg={responseMsg}
        responseErrorMsg={responseErrorMsg}
      />

      <Box my={1}>
        <Grid container direction='row' justifyContent='space-between' alignItems='center'>
          {/* <Grid item>
            <Link color='#2065D1' underline='none' style={{ cursor: 'default' }}>
              {"Don't get OTP"}
            </Link>
          </Grid> */}
          <Grid item>
            <Typography>Don&apos;t get OTP</Typography>
          </Grid>
          <Grid item>
            <Button
              type='submit'
              variant='outlined'
              size='small'
              onClick={handleEmail}
              sx={{
                width: '100%',
                height: '40px',
                borderRadius: '20px',
                '&:hover': {
                  backgroundColor: '#FC6011',
                },
              }}
              disabled={
                !otpGeneration.loading &&
                (otpGeneration?.response?.message === undefined ||
                  otpGeneration?.response?.message === '')
                  ? true 
                  : !otpGeneration.loading &&
                    (otpGeneration?.response?.message !== undefined ||
                      otpGeneration?.response?.message !== '')
                  ? false
                  : otpGeneration.loading &&
                    (otpGeneration?.response?.message !== undefined ||
                      otpGeneration?.response?.message !== '')
                  ? true
                  : otpGeneration.loading &&
                    (otpGeneration?.response?.message === undefined ||
                      otpGeneration?.response?.message === '')
                  ? true
                  : false
              }
             
            >
              <Grid container direction='row' justifyContent='center' alignItems='center'>
                {otpGeneration.loading && otpGeneration?.response?.message !== undefined ? (
                  <Grid item>
                    <CircularProgress color='inherit' size={20} />
                  </Grid>
                ) : (
                  <Grid item>
                    <Typography style={{ textTransform: 'none' }}>Resend OTP</Typography>
                  </Grid>
                )}
              </Grid>
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}
