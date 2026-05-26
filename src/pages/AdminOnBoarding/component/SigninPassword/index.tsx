import * as React from 'react'
import {
  Grid,
  Box,
  Collapse,
  Alert,
  Typography,
  CircularProgress,
  Stack,
  Link,
  Button,
  AlertColor,
  InputAdornment,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
} from '@mui/material'
import { useAppSelector } from 'reduxStore/hooks'
import { LoginBody } from 'reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginModel'
import { useDispatch } from 'react-redux'
import { AppDispatch } from 'reduxStore/store'
import { useNavigate } from 'react-router-dom'
import { fetchAdminLoginDetails } from 'reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginSlice'
import { login } from 'reduxStore/jwtAdminLogIn/loginSlice'
import { JwtTokenAuthBody } from 'reduxStore/jwtAdminLogIn/loginModel'
import MWTextField from 'components/MWTextField'
import { useEffect, useState } from 'react'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { clearMessage, forgotPassword } from 'reduxStore/forgotPassword/forgotPasswordSlice'
import CloseIcon from '@mui/icons-material/Close'
import { ForgotPasswordParam } from 'reduxStore/forgotPassword/Model'

export default function SigninwithPassword() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const loginDetails = useAppSelector((state) => state.login)
  const adminLoginDetailsResponse = useAppSelector((state) => state.jwtadminlogin)
  const forgotPasswordStore = useAppSelector((state) => state.forgotPassword)

  const [access, setToken] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [responseMsg, setResponseMsg] = React.useState('')
  const [responseMsgType, setResponseMsgType] = React.useState<AlertColor>('success')

  const [email, setEmail] = React.useState('')
  const [errorEmail, setErrorEmail] = useState('')
  const [errorpassword, setErrorPassword] = useState('')

  const handleChange = (prop: keyof State) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword({ ...password, [prop]: event.target.value })
    setErrorPassword('')
  }
  interface State {
    password: string
    showPassword: boolean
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

  const handleClickShowPassword = () => {
    setPassword({ ...password, showPassword: !password.showPassword })
  }

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setForgotPasswordEmail('')
    setForgotPasswordErrorEmail('')
  }

  const [forgotPasswordEmail, setForgotPasswordEmail] = React.useState('')
  const [forgotPasswordErrorEmail, setForgotPasswordErrorEmail] = React.useState('')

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

  function isValidEmail(email: string) {
    return /\S+@\S+\.\S+/.test(email)
  }

  function isValidPhone(phone: string) {
    return /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(phone)
  }

  return (
    <Stack direction='column' justifyContent='center' alignItems='stretch'>
      <Box my={4} mx={4} onKeyDown={keyDownEvent}>
        <MWTextField
          fullWidth
          size='medium'
          value={email}
          error={errorEmail === '' ? false : true}
          label='Email or Phone number'
          placeholder='Please enter email or phone number'
          id='emailFieldID'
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
        />
        <MWTextField
          fullWidth
          size='medium'
          value={password.password}
          error={errorpassword === '' ? false : true}
          label='Enter your password'
          placeholder='Enter your password'
          id='outlined-adornment-password'
          type={password.showPassword ? 'text' : 'Password'}
          onChange={handleChange('password')}
          helperText={errorpassword === '' ? 'Please enter password' : errorpassword}
          sx={{ mt: 4 }}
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
          }}
        />
        <Box sx={{ float: 'inline-end', mb: 1, cursor: 'pointer' }}>
          <Link color='#2065D1' onClick={handleClickOpen}>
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
        </Box>
        <Button type='submit' fullWidth variant='contained' size='large' onClick={handleLogin}>
          {loginDetails.loading === true ? (
            <Stack direction='row' spacing={1}>
              <Typography>Sign In</Typography>
              <Box pl={1}>
                <CircularProgress color='inherit' size={18} />
              </Box>
            </Stack>
          ) : (
            <Typography>Sign In</Typography>
          )}
        </Button>
        <Box mt={4}>
          <Grid container direction='row' justifyContent='space-between' alignItems='center'>
            <Grid item>
              <Typography style={{ color: '#2065D1' }}>Don&apos;t have an account?</Typography>
            </Grid>
            <Grid item>
              <Link href='/signup' color='#2065D1'>
                {'Sign Up'}
              </Link>
            </Grid>
          </Grid>
        </Box>
        <Box my={2}>
          {responseMsg !== '' ? (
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
          ) : null}
        </Box>
      </Box>
      <Box>{loginText}</Box>
    </Stack>
  )
}
