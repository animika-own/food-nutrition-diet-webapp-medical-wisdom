import * as React from 'react'
import {
  Box,
  Typography,
  CircularProgress,
  Stack,
  Button,
  AlertColor,
  Collapse,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material'
import ResponseBanner from 'components/ReponseBanner'
import MWTextField from 'components/MWTextField'
import { useAppSelector } from 'reduxStore/hooks'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { useDispatch } from 'react-redux'
import { AppDispatch } from 'reduxStore/store'
import { Otp } from 'reduxStore/otpGeneration/otpGenerateSlice'
import { OtpGenerateBody } from 'reduxStore/otpGeneration/Model'
import { useNavigate } from 'react-router-dom'
import { fetchAdminLoginDetails } from 'reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginSlice'
import { LoginBody } from 'reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginModel'

interface SignInForm {
  email?: string
  otp: string
  showOtp: boolean
}

type Props = {
  emailorph: string
  responseStatus: number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updatedDataStateFromOtp: any
  loadingState: boolean
  responseErrorMsg: string
}

export default function SigninwithOtp({ responseStatus, responseErrorMsg }: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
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

  const [errorOtp, setErrorOtp] = React.useState('')
  const [responseMsg, setResponseMsg] = React.useState('')
  const [responseMsgType, setResponseMsgType] = React.useState<AlertColor>('success')
  const [open, setOpen] = React.useState(false)
  const [access, setToken] = React.useState('')
  const otpGen = useAppSelector((state) => state.otpGenerate)
  const loginDetails = useAppSelector((state) => state.login)
  const adminLoginDetailsResponse = useAppSelector((state) => state.jwtadminlogin)

  React.useEffect(() => {
    if (loginDetails?.response?.access !== undefined) {
      setToken(loginDetails?.response?.access)
    }
    if (loginDetails?.error !== '') {
      setOpen(true)
      setResponseMsg(loginDetails?.error)
      setResponseMsgType('error')
    }
  }, [loginDetails])

  React.useEffect(() => {
    if (access !== '') {
      dispatch(fetchAdminLoginDetails({ access: access } as LoginBody))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [access])

  React.useEffect(() => {
    if (adminLoginDetailsResponse?.adminLoginDetailsRes?.user?.id !== undefined) {
      navigate('/dashboard/app')
      window.location.reload()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminLoginDetailsResponse])

  React.useEffect(() => {
    if (otpGen?.error !== '') {
      setResponseMsgType('error')
    }
  })

  const [email] = React.useState('')

  const otpBody = {
    email: email.toLowerCase(),
  } as OtpGenerateBody

  const handleOtp = () => {
    const emailFormat = '/^([0-9]{9})|([A-Za-z0-9._%\\+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,15})$/'
    if (otp.otp === '') {
      setErrorOtp('Otp field is empty')
    } else if (otp.otp !== emailFormat) {
      setErrorOtp('Input is invalid')
    } else {
      setErrorOtp('')
      dispatch(Otp(otpBody))
    }
  }

  const [otp, setOtp] = React.useState<SignInForm>({
    otp: '',
    showOtp: false,
  })
  console.log('otp', otp)
  const handleChange = (prop: keyof SignInForm) => (event: React.ChangeEvent<HTMLInputElement>) => {
    
    setOtp({ ...otp, [prop]: event.target.value })
    setErrorOtp('')
  }
  const handleClickShowPassword = () => {
    setOtp({ ...otp, showOtp: !otp.showOtp })
  }
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  return (
    <Box my={4}>
      <MWTextField
        fullWidth
        size='medium'
        value={otp.otp}
        error={errorOtp === '' ? false : true}
        label='OTP'
        placeholder='Enter your OTP'
        id='outlined-adornment-password'
        type={otp.showOtp ? 'text' : 'password'}
        onChange={handleChange('otp')}
        helperText={errorOtp === '' ? 'This field is required' : errorOtp}
        disabled={visibility}
        InputProps={{
          endAdornment: (
            <InputAdornment position='end'>
              <IconButton
                aria-label='toggle password visibility'
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
              >
                {otp.showOtp ? <Visibility /> : <VisibilityOff />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        inputProps={{ maxLength: 4, minLength:4 }}
        />
      <Button
        type='submit'
        fullWidth
        variant='contained'
        size='large'
        disabled={visibility}
        onClick={handleOtp}
      >
        {loginDetails.loading == true ? (
          <Stack direction='row' spacing={1}>
            <Typography style={{ textTransform: 'none' }}>Log in</Typography>
            <Box pl={1}>
              <CircularProgress color='inherit' size={18} />
            </Box>
          </Stack>
        ) : (
          <Typography style={{ textTransform: 'none' }}>Log in</Typography>
        )}
      </Button>
      <ResponseBanner responseErrorMsg={responseErrorMsg} />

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
    </Box>
  )
}
