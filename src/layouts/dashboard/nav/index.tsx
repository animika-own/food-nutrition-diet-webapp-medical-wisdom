import PropTypes from 'prop-types'
import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
// @mui
import { styled, alpha } from '@mui/material/styles'
import { Box, Link, Drawer, Typography, Avatar, IconButton } from '@mui/material'
// hooks
import useResponsive from '../../../hooks/useResponsive'
// components
import Scrollbar from '../../../components/scrollbar/Scrollbar'
import NavSection from '../../../components/nav-section'
import navConfig from './config'

// ----------------------------------------------------------------------

const NAV_WIDTH = 280

const StyledAccount = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(2, 2.5),
  borderRadius: Number(theme.shape.borderRadius) * 1.5,
  backgroundColor: alpha(theme.palette.grey[500], 0.12),
}))

// ----------------------------------------------------------------------
interface navParams {
  openNav: boolean
  onCloseNav: () => void
  data?: never[] | undefined
}

Nav.propTypes = {
  openNav: PropTypes.bool,
  onCloseNav: PropTypes.func,
}

export default function Nav({ openNav, onCloseNav }: navParams) {
  const { pathname } = useLocation()
  const isDesktop = useResponsive('up', 'lg', '')

  const fName = localStorage.getItem('firstName')
  const lName = localStorage.getItem('lastName')
  const fullname = fName + ' ' + lName
  const fullName = fullname.toUpperCase()


  const userEmailCheck = function () {
    return localStorage.getItem('email')
  }
  const userEmail: string | null = userEmailCheck()

  useEffect(() => {
    if (openNav) {
      onCloseNav()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  const renderContent = (
    <Scrollbar
      sx={{ 
        height: 1,
        '& .simplebar-content': { height: 1, display: 'flex', flexDirection: 'column' },
      }}
      data-testid='navComp'
    >
      <Box sx={{ mt: 10.5, mb: 1, mx: 2.5 }}>
        <Link underline='none'>
          <StyledAccount>
            <IconButton>
              <Avatar />
            </IconButton>

            <Box sx={{ ml: 2 }}>
              <Typography variant='subtitle2' sx={{ color: 'text.primary' }}>
                {fullName}
              </Typography>

              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                {userEmail}
              </Typography>
            </Box>
          </StyledAccount>
        </Link>
      </Box>

      <NavSection data={navConfig} />

      <Box sx={{ flexGrow: 1 }} />
    </Scrollbar>
  )

  return (
    <Box
      component='nav'
      sx={{
        flexShrink: { lg: 0 },
        width: { lg: NAV_WIDTH },
        display: { xs: 'none', sm: 'block' },
      }}
    >
      {isDesktop ? (
        <Drawer
          open
          variant='permanent'
          PaperProps={{
            sx: {
              width: NAV_WIDTH,
              bgcolor: 'background.default',
              borderRightStyle: 'dashed',
            },
          }}
        >
          {renderContent}
        </Drawer>
      ) : (
        <Drawer
          open={openNav}
          onClose={onCloseNav}
          ModalProps={{
            keepMounted: true,
          }}
          PaperProps={{
            sx: { width: NAV_WIDTH },
          }}
        >
          {renderContent}
        </Drawer>
      )}
    </Box>
  )
}
