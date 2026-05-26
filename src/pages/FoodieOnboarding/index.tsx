/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Alert,
  AlertColor,
  // AlertColor,
  Box,
  Button,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  Link,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import OnboardingLayout from '../../layouts/OnboardingLayout'
import { useAppSelector } from '../../reduxStore/hooks'
import { fetchAdminLoginDetails } from '../../reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginSlice'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../../reduxStore/store'
import { LoginBody } from '../../reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginModel'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { JwtTokenAuthBody } from '../../reduxStore/jwtAdminLogIn/loginModel'
import { login } from '../../reduxStore/jwtAdminLogIn/loginSlice'
import CloseIcon from '@mui/icons-material/Close'
import MWTextField from '../../components/MWTextField'
import { clearMessage, forgotPassword } from '../../reduxStore/forgotPassword/forgotPasswordSlice'
import { ForgotPasswordParam } from '../../reduxStore/forgotPassword/Model'
import { useNavigate } from 'react-router-dom'

// ----------------------------------------------------------------------
export default function FoodieLoginPage() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const [email, setEmail] = React.useState('')
  const [errorEmail, setErrorEmail] = useState('')
  const [errorpassword, setErrorPassword] = useState('')
  const loginDetails = useAppSelector((state) => state.login)
  const [access, setToken] = React.useState('')
  const [open, setOpen] = React.useState(false)
  // const [responseMsg, setResponseMsg] = React.useState('')
  // const [responseMsgType, setResponseMsgType] = React.useState<AlertColor>('success')
  const adminLoginDetailsResponse = useAppSelector((state) => state.jwtadminlogin)
  const forgotPasswordStore = useAppSelector((state) => state.forgotPassword)
  const loginStore = useAppSelector((state) => state.login)

  interface State {
    password: string
    showPassword: boolean
  }

  const handleChange = (prop: keyof State) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword({ ...password, [prop]: event.target.value })
    setErrorPassword('')
  }

  const [password, setPassword] = React.useState<State>({
    password: '',
    showPassword: false,
  })

  React.useEffect(() => {
    if (loginDetails?.response?.access !== undefined) {
      setToken(loginDetails?.response?.access)
    }
    if (loginDetails?.error !== '') {
      setOpen(true)
      // setResponseMsg(loginDetails?.error)
      // setResponseMsgType('error')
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
      navigate('/foodiedashboard')
      window.location.reload()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminLoginDetailsResponse])

  function isValidEmail(email: string) {
    return /\S+@\S+\.\S+/.test(email)
  }

  function isValidPhone(phone: string) {
    return /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(phone)
  }
  const handleClickShowPassword = () => {
    setPassword({ ...password, showPassword: !password.showPassword })
  }
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }
  const handleClickOpen = () => {
    setOpen(true)
  }
  const authApiBody = {
    username: email.toLowerCase(),
    password: password.password,
  } as JwtTokenAuthBody

  const handleLogin = () => {
    if (email === '' && password.password === '') {
      setErrorEmail('Email is empty')
      setErrorPassword('Password is empty')
    } else if (email === '' && password.password !== '') {
      setErrorPassword('')
      setErrorEmail('Email is empty')
    } else if (email !== '' && password.password === '') {
      setErrorEmail('')
      setErrorPassword('Password is empty')
    } else {
      setErrorEmail('')
      setErrorPassword('')
      dispatch(login(authApiBody))
    }
  }
  const keyDownEvent = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter') {
      handleLogin()
    }
  }

  const [forgotPasswordEmail, setForgotPasswordEmail] = React.useState('')
  const [forgotPasswordErrorEmail, setForgotPasswordErrorEmail] = React.useState('')

  const handleClose = () => {
    setOpen(false)
    setForgotPasswordEmail('')
    setForgotPasswordErrorEmail('')
  }

  const forgotPasswordBody = {
    email: forgotPasswordEmail.toLowerCase(),
  } as ForgotPasswordParam

  const userForgotPassword = () => {
    if (forgotPasswordEmail === '') {
      setForgotPasswordErrorEmail('Email is empty')
    } else {
      setForgotPasswordErrorEmail('')
      dispatch(forgotPassword(forgotPasswordBody))
    }
  }

  const [loginMsg, setLoginMsg] = useState('')
  const [loginStatus, setLoginStatus] = useState<AlertColor>('success')

  const closeSuccessBanner = () => {
    setLoginMsg('')
  }
  const loginText = loginMsg ? (
    <Snackbar
      open={loginMsg === '' ? false : true}
      autoHideDuration={3000}
      onClose={closeSuccessBanner}
    >
      <Alert variant='filled' severity={loginStatus} onClose={() => closeSuccessBanner()}>
        {loginMsg}
      </Alert>
    </Snackbar>
  ) : (
    ''
  )

  useEffect(() => {
    if (loginDetails?.response?.access !== undefined) {
      setLoginMsg('Successfully logged in')
      setLoginStatus('success')
    }
    if (loginDetails?.error !== '') {
      setLoginMsg('Something went wrong')
      setLoginStatus('error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loginDetails])

  useEffect(() => {
    if (loginStore?.response?.access !== undefined) {
      setLoginMsg('Successfully logged in')
      setLoginStatus('success')
    }
    if (loginStore?.error !== '') {
      setLoginMsg(loginStore?.error)
      setLoginStatus('error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loginStore])

  const buttonArray = [{ name: 'Admin' }, { name: 'Chef' }]
  const onClick = (name: string) => {
    if (name === 'Admin') {
      navigate('/adminlogin')
    } else {
      navigate('/cheflogin')
    }
  }

  const actualPageMarkup = (
    <Box my={3} mx={3} onKeyDown={keyDownEvent}>
      <Stack direction='column' justifyContent='space-evenly' alignItems='center' spacing={2}>
        <Typography fontWeight='bold'>Add your details to login as Foodie</Typography>
        <TextField
          fullWidth
          size='medium'
          value={email}
          error={errorEmail === '' ? false : true}
          placeholder='Enter your official mail id'
          id='emailFieldID'
          data-testid='emailid-field'
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            setEmail(event.target.value)
            setErrorEmail('')
            if (!(isValidEmail(event.target.value) || isValidPhone(event.target.value))) {
              setErrorEmail('Please enter valid email or phone number')
            } else {
              setErrorEmail('')
            }
          }}
          helperText={errorEmail === '' ? 'Please provide email or phone number' : errorEmail}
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
        <TextField
          fullWidth
          size='medium'
          value={password.password}
          error={errorpassword === '' ? false : true}
          placeholder='Enter your password'
          id='outlined-adornment-password'
          data-testid='password-field'
          type={password.showPassword ? 'text' : 'Password'}
          onChange={handleChange('password')}
          helperText={errorpassword === '' ? 'Please enter password' : errorpassword}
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

        <Grid container direction='row' justifyContent='space-between' alignItems='center'>
          <Grid item sx={{ float: 'inline-end', mb: 1, cursor: 'pointer' }}>
            <Link color='#FC6011' onClick={handleClickOpen}>
              {'Forgot Password'}
            </Link>
            <Dialog
              open={open}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onClose={(_event: any, reason: any) => {
                if (reason && reason == 'backdropClick') return
                handleClose()
              }}
              disableEscapeKeyDown
              aria-labelledby='customized-dialog-title'
            >
              <DialogTitle>
                <Grid
                  container
                  direction='row'
                  justifyContent='space-between'
                  alignItems='flex-start'
                >
                  <Grid item>Forgot Password</Grid>
                  <Grid item>
                    <IconButton
                      aria-label='close'
                      onClick={() => handleClose()}
                      sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500],
                      }}
                    >
                      <CloseIcon fontSize='inherit' />
                    </IconButton>
                  </Grid>
                </Grid>
              </DialogTitle>

              <DialogContent>
                <DialogContentText>
                  Please enter your email address here. We will send you a temporary password.
                </DialogContentText>

                <MWTextField
                  fullWidth
                  size='medium'
                  value={forgotPasswordEmail}
                  error={forgotPasswordErrorEmail === '' ? false : true}
                  label='Email Address'
                  placeholder='Please enter email address'
                  id='emailFieldID'
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    setForgotPasswordEmail(event.target.value)
                    setForgotPasswordErrorEmail('')
                  }}
                  helperText={
                    forgotPasswordErrorEmail === ''
                      ? 'Please provide email address'
                      : forgotPasswordErrorEmail
                  }
                  sx={{ my: 2 }}
                />

                {forgotPasswordStore?.error !== '' ? (
                  <Alert
                    severity='error'
                    onClose={() => {
                      dispatch(clearMessage())
                    }}
                  >
                    {forgotPasswordStore?.error}
                  </Alert>
                ) : null}
              </DialogContent>
              <DialogActions>
                <Button
                  variant='contained'
                  onClick={() => {
                    userForgotPassword()
                  }}
                  sx={{ bgcolor: '#FC6011' }}
                >
                  <Grid container direction='row' justifyContent='center' alignItems='center'>
                    {forgotPasswordStore.loading ? (
                      <Grid item>
                        <CircularProgress color='inherit' size={20} />
                      </Grid>
                    ) : (
                      <Grid item>
                        <Typography style={{ textTransform: 'none' }}>Send</Typography>
                      </Grid>
                    )}
                  </Grid>
                </Button>
              </DialogActions>
            </Dialog>
          </Grid>
          <Grid item>
            <Button
              variant='contained'
              sx={{
                width: '100%',
                height: '40px',
                borderRadius: '20px',
                bgcolor: '#FC6011',
                '&:hover': {
                  backgroundColor: '#FC6011',
                },
              }}
              onClick={handleLogin}
              disabled={email !== '' && password.password !== '' ? false : true}
              data-testid="login-button"
            >
              {loginDetails.loading === true ? (
                <Stack direction='row' spacing={1}>
                  <Typography sx={{ textTransform: 'none' }}>Login</Typography>
                  <Box pl={1}>
                    <CircularProgress color='inherit' size={18} />
                  </Box>
                </Stack>
              ) : (
                <Typography sx={{ textTransform: 'none' }}>Login</Typography>
              )}
            </Button>
          </Grid>
        </Grid>
        <Grid item>
          <Typography style={{ textTransform: 'none' }}>
            Don&apos;t have an account?{' '}
            <Link color='#FC6011' href='/signup'>
              Signup
            </Link>
          </Typography>
        </Grid>
        <Grid
          container
          direction='column'
          justifyContent='space-around'
          alignItems='center'
          spacing={2}
        >
          <Grid item>
            <Typography sx={{ textTransform: 'none' }}>Not Foodie?</Typography>
          </Grid>
          <Grid item>
            <Stack direction='row' justifyContent='space-evenly' alignItems='center' spacing={2}>
              {buttonArray.map((item: any, index: number) => (
                <Button
                  name='login'
                  key={index}
                  variant='contained'
                  sx={{
                    width: '100%',
                    height: '40px',
                    borderRadius: '20px',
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
          </Grid>
        </Grid>
        {loginText}
      </Stack>
    </Box>
  )
  return (
    <div data-testid='login'>
      <Container maxWidth='xl'>
        <OnboardingLayout>{actualPageMarkup}</OnboardingLayout>
      </Container>
    </div>
  )
}
