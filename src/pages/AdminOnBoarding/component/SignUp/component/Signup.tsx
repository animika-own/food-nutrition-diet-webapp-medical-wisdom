/* eslint-disable camelcase */
import * as React from 'react'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import {
  Alert,
  AlertColor,
  CircularProgress,
  Collapse,
  IconButton,
  InputAdornment,
  Snackbar,
  Stack,
} from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { useAppSelector } from '../../../../../reduxStore/hooks'
import { SignupBody } from '../../../../../reduxStore/signup/Model'
import { Signup } from '../../../../../reduxStore/signup/signupSlice'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../../../../../reduxStore/store'
import ResponseBanner from '../../../../../components/ReponseBanner'
import MWTextField from '../../../../../components/MWTextField'
import { useEffect, useState } from 'react'
import { fetchAdminLoginDetails } from '../../../../../reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginSlice'
import { LoginBody } from '../../../../../reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginModel'

interface SignUpForm {
  otp?: string
  first_name?: string
  last_name?: string
  password?: string
  showPassword?: boolean
}

type Props = {
  emailorph: string
  responseStatus: number
}

export default function SignUp({ emailorph, responseStatus }: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const signUpDetails = useAppSelector((state) => state.signup)
  const adminLoginDetailsResponse = useAppSelector((state) => state.jwtadminlogin)

  const [responseMsgType, setResponseMsgType] = React.useState<AlertColor>('success')
  const [open, setOpen] = React.useState(false)
  const [access, setToken] = React.useState('')
  const [responseMsg, setResponseMsg] = React.useState('')
  const [visibility, setVisibility] = React.useState(true)
  const [status, setStatus] = React.useState<number | null>(null)

  React.useEffect(() => {
    setStatus(responseStatus)
  }, [responseStatus])

  React.useEffect(() => {
    if (status === 1) {
      setVisibility(false)
    }
  }, [status])

  React.useEffect(() => {
    if (signUpDetails?.response?.access !== undefined) {
      setToken(signUpDetails?.response?.access)
    }
    if (signUpDetails?.error !== '') {
      setResponseMsg(signUpDetails?.error)
      setResponseMsgType('error')
    }
  }, [signUpDetails])

  React.useEffect(() => {
    if (adminLoginDetailsResponse?.adminLoginDetailsRes?.user?.id !== undefined) {
      navigate('/dashboard/app')
      window.location.reload()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminLoginDetailsResponse])

  React.useEffect(() => {
    if (access !== '') {
      dispatch(fetchAdminLoginDetails({ access: access } as LoginBody))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [access])

  const [first_name, setFirstName] = React.useState<SignUpForm>({
    first_name: '',
  })

  const handleFirstNameChange =
    (prop: keyof SignUpForm) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFirstName({ ...first_name, [prop]: event.target.value })
    }

  const [last_name, setLastName] = React.useState<SignUpForm>({
    last_name: '',
  })
  const handleLastNameChange =
    (prop: keyof SignUpForm) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setLastName({ ...last_name, [prop]: event.target.value })
    }

  interface State {
    password: string
    showPassword: boolean
  }

  const [password, setPassword] = React.useState<State>({
    password: '',
    showPassword: false,
  })

  const handlePasswordChange =
    (prop: keyof State) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setPassword({ ...password, [prop]: event.target.value })
    }

  const handleClickShowPassword = () => {
    setPassword({ ...password, showPassword: !password.showPassword })
  }

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  interface otpState {
    otp: string
    showOtp: boolean
  }

  const [otp, setOtpValue] = React.useState<otpState>({
    otp: '',
    showOtp: false,
  })

  const handleClickShowOtp = () => {
    setOtpValue({ ...otp, showOtp: !otp.showOtp })
  }

  const handleSetOtpChange =
    (prop: keyof SignUpForm) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setOtpValue({ ...otp, [prop]: event.target.value })
    }

  const handleMouseDownOtp = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  const [errorOtp, setErrorOtp] = useState('')
  const [errorFirstname, setErrorFirstname] = useState('')
  const [errorLastname, setErrorLastname] = useState('')
  const [errorpassword, setErrorPassword] = useState('')

  const signupBody = {
    email: emailorph.toLowerCase(),
    password: password.password,
    first_name: first_name.first_name,
    last_name: last_name.last_name,
    otp: otp.otp,
  } as SignupBody

  const handleSignup = () => {
    if (
      otp.otp === '' &&
      first_name.first_name === '' &&
      last_name.last_name === '' &&
      password.password === ''
    ) {
      setErrorOtp('Otp is empty')
      setErrorFirstname('Firstname is empty')
      setErrorLastname('Lastname is empty')
      setErrorPassword('Password is empty')
    } else if (
      otp.otp === '' &&
      first_name.first_name !== '' &&
      last_name.last_name === '' &&
      password.password === ''
    ) {
      setErrorFirstname('First name is empty')
      setErrorOtp('')
      setErrorLastname('')
      setErrorPassword('')
    } else if (
      otp.otp === '' &&
      first_name.first_name === '' &&
      last_name.last_name !== '' &&
      password.password === ''
    ) {
      setErrorLastname('Last name is empty')
      setErrorFirstname('')
      setErrorOtp('')
      setErrorPassword('')
    } else if (
      otp.otp === '' &&
      first_name.first_name === '' &&
      last_name.last_name === '' &&
      password.password !== ''
    ) {
      setErrorPassword('Password is empty')
      setErrorFirstname('')
      setErrorLastname('')
      setErrorOtp('')
    } else {
      setErrorFirstname('')
      setErrorLastname('')
      setErrorOtp('')
      setErrorPassword('')
      dispatch(Signup(signupBody))
    }
  }

  const signupStoreValue = useAppSelector((state) => state.signup)

  // Signup success/ error message
  const [signupMsg, setSignupMsg] = useState('')
  const [signupStatus, setSignupStatus] = useState<AlertColor>('success')
  const closeSuccessBanner = () => {
    setSignupMsg('')
  }

  useEffect(() => {
    if (signupStoreValue?.response?.message !== undefined) {
      setSignupMsg('Successfully logged out')
      setSignupStatus('success')
    }
    if (signupStoreValue?.error !== '') {
      setSignupMsg('Something went wrong')
      setSignupStatus('error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signupStoreValue])

  const signupText =
    signupMsg !== '' ? (
      <Snackbar
        open={signupMsg === '' ? false : true}
        autoHideDuration={3000}
        onClose={closeSuccessBanner}
      >
        <Alert variant='filled' severity={signupStatus} onClose={() => closeSuccessBanner()}>
          {signupMsg}
        </Alert>
      </Snackbar>
    ) : (
      ''
    )

  return (
    <Box>
       <MWTextField
        fullWidth
        size='medium'
        value={otp.otp}
        error={errorOtp === '' ? false : true}
        label='OTP'
        type={otp.showOtp ? 'text' : 'Password'}
        placeholder='Please enter OTP'
        id='outlined-adornment-fullname'
        data-testid='otp-field'
        onChange={handleSetOtpChange('otp')}
        disabled={visibility}
        helperText={errorOtp === '' ? 'Please provide OTP' : errorOtp}
        inputProps={{ maxLength: 4, minLength: 4 }}
        InputProps={{
          endAdornment: (
            <InputAdornment position='end'>
              <IconButton
                aria-label='toggle password visibility'
                onClick={handleClickShowOtp}
                onMouseDown={handleMouseDownOtp}
              >
                {otp.showOtp ? <Visibility /> : <VisibilityOff />}
              </IconButton>
            </InputAdornment>
          ),
          style: {
            height: '50px',
            borderRadius: '25px',
          },
        }}
      />

      <MWTextField
        fullWidth
        size='medium'
        value={first_name.first_name}
        error={errorFirstname === '' ? false : true}
        label='First Name'
        placeholder='Please enter Firstname'
        id='outlined-adornment-firstName'
        data-testid='fName-field'
        onChange={handleFirstNameChange('first_name')}
        disabled={visibility}
        helperText={errorFirstname === '' ? 'Please provide Firstname' : errorFirstname}
        InputProps={{
          style: {
            height: '50px',
            borderRadius: '25px',
          },
        }}
      />

      <MWTextField
        fullWidth
        size='medium'
        value={last_name.last_name}
        error={errorLastname === '' ? false : true}
        label='Last Name'
        placeholder='Please enter Lastname'
        id='outlined-adornment-lastName'
        data-testid='lName-field'
        onChange={handleLastNameChange('last_name')}
        disabled={visibility}
        helperText={errorLastname === '' ? 'Please provide Firstname' : errorLastname}
        InputProps={{
          style: {
            height: '50px',
            borderRadius: '25px',
          },
        }}
      />

      <MWTextField
        fullWidth
        size='medium'
        value={password.password}
        error={errorpassword === '' ? false : true}
        label='Enter your password'
        placeholder='Enter your password'
        id='outlined-adornment-password'
        data-testid='password-field'
        type={password.showPassword ? 'text' : 'Password'}
        onChange={handlePasswordChange('password')}
        helperText={errorpassword === '' ? 'Please enter password' : errorpassword}
        disabled={visibility}
        InputProps={{
          endAdornment: (
            <InputAdornment position='end'>
              <IconButton
                aria-label='toggle password visibility'
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
              >
                {password.showPassword ? <Visibility /> : <VisibilityOff />}
              </IconButton>
            </InputAdornment>
          ),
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
        disabled={visibility}
        size='large'
        onClick={handleSignup}
        sx={{
          width: '100%',
          height: '40px',
          borderRadius: '20px',
          bgcolor: '#FC6011',
          '&:hover': {
            backgroundColor: '#FC6011',
          },
        }}
        data-testid='signup-button'
      >
        {signUpDetails.loading === true ? (
          <Stack direction='row' spacing={1}>
            <Typography>Sign Up</Typography>
            <Box pl={1}>
              <CircularProgress color='inherit' size={18} />
            </Box>
          </Stack>
        ) : (
          <Typography>Sign Up</Typography>
        )}
      </Button>

      <Box my={2}>
        <Grid container direction='row' justifyContent='space-between' alignItems='center'>
          <Grid item>
            <Link color='#000' underline='none' style={{ cursor: 'default' }}>
              {'Already have an account?'}
            </Link>
          </Grid>
          <Grid item>
            <Link href='/landingpage' color='#FC6011'>
              {'Login'}
            </Link>
          </Grid>
        </Grid>
      </Box>
      <ResponseBanner
        responseMsg={signUpDetails.response.message}
        responseErrorMsg={signUpDetails.error}
      />
      {responseMsg !== '' ? (
        <Box my={2}>
          <Collapse in={open}>
            <Alert
              severity={responseMsgType}
              onClose={() => {
                setOpen(false)
                setResponseMsg('')
              }}
            >
              {responseMsg}
            </Alert>
          </Collapse>
        </Box>
      ) : null}
      <Box>{signupText}</Box>
    </Box>
  )
}
