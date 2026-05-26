import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
// @mui
import { styled } from '@mui/material/styles'
//
import Header from './header'
import Nav from './nav'
import Router from '../../Routes'
import { useAppSelector } from '../../reduxStore/hooks'
import { Alert, AlertColor, Snackbar } from '@mui/material'
// ----------------------------------------------------------------------

const APP_BAR_MOBILE = 64
const APP_BAR_DESKTOP = 20

const StyledRoot = styled('div')({
  display: 'flex',
  minHeight: '100%',
  overflow: 'hidden',
})

const Main = styled('div')(({ theme }) => ({
  flexGrow: 1,
  overflow: 'auto',
  minHeight: '80%',
  paddingTop: APP_BAR_MOBILE + 24,
  paddingBottom: theme.spacing(10),
  [theme.breakpoints.up('lg')]: {
    paddingTop: APP_BAR_DESKTOP + 24,
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
}))

// ----------------------------------------------------------------------

export default function DashboardLayout() {
  const [open, setOpen] = useState(false)
  const token = localStorage.getItem('access')
  const logoutStoreValue = useAppSelector((state) => state.logout)
  // Log out success/ error message
  const [logoutMsg, setLogoutMsg] = useState('')
  const [logoutStatus, setLogoutStatus] = useState<AlertColor>('success')
  const closeSuccessBanner = () => {
    setLogoutMsg('')
  }

  useEffect(() => {
    if (logoutStoreValue?.response?.message !== undefined) {
      setLogoutMsg('Successfully logged out')
      setLogoutStatus('success')
    }
    if (logoutStoreValue?.error !== '') {
      setLogoutMsg('Something went wrong')
      setLogoutStatus('error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logoutStoreValue])

  const logoutText =
    logoutMsg !== '' ? (
      <Snackbar
        open={logoutMsg === '' ? false : true}
        autoHideDuration={3000}
        onClose={closeSuccessBanner}
      >
        <Alert variant='filled' severity={logoutStatus} onClose={() => closeSuccessBanner()}>
          {logoutMsg}
        </Alert>
      </Snackbar>
    ) : (
      ''
    )

  return (
    <StyledRoot>
      {token ? <Header onOpenNav={() => setOpen(true)} /> : null}

      {token ? <Nav openNav={open} onCloseNav={() => setOpen(false)} /> : null}
      <Main>
        <Outlet />
        <Router />
        {logoutText}
      </Main>
    </StyledRoot>
  )
}
