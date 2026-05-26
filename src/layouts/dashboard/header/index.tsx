import PropTypes from 'prop-types';
// @mui
import { styled } from '@mui/material/styles';
import { Box, Stack, AppBar, Toolbar, IconButton} from '@mui/material';
// utils
// import { bgBlur } from 'utils/cssStyles';
import AccountPopover from './AccountPopover'
import React from 'react'
import MenuIcon from '@mui/icons-material/Menu'

import logo from '../../../images/icon.svg';

// ----------------------------------------------------------------------

const HEADER_MOBILE = 64
const HEADER_DESKTOP = 70

const StyledRoot = styled(AppBar)(() => ({
  // ...bgBlur({ color: theme.palette.background.default }),
  boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
}))


const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  minHeight: HEADER_MOBILE,
  [theme.breakpoints.up('lg')]: {
    minHeight: HEADER_DESKTOP,
    padding: theme.spacing(0, 5),
  },
}))

// ----------------------------------------------------------------------

interface HeaderModel {
  onOpenNav: () => void
}

Header.propTypes = {
  onOpenNav: PropTypes.func,
}

export default function Header({ onOpenNav }: HeaderModel) {
  return (
    <StyledRoot
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
      data-testid='headerComp'
    >
      <AppBar position='fixed' sx={{ backgroundColor: '#eeeeee' }}>
        <StyledToolbar>
          <IconButton
            onClick={onOpenNav}
            sx={{
              mr: 1,
              color: 'text.primary',
              display: { lg: 'none' },
            }}
            data-testid='menu-btn'
          >
            <MenuIcon />
          </IconButton>
          <img
            src={logo}
            alt='logo'
            data-testid='logo'
            style={{ height: '70px', width: '70px', marginRight: '5px' }}
          />
          <Box sx={{ flexGrow: 1 }} />
          <Stack direction='row' justifyContent='space-between' alignItems='center' spacing={4}>
            <AccountPopover />
          </Stack>
        </StyledToolbar>
      </AppBar>
    </StyledRoot>
  )
}
