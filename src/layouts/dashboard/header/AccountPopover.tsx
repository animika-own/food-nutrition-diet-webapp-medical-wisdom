import React, { useState } from 'react'
import {
  Box,
  Divider,
  Typography,
  Stack,
  MenuItem,
  Avatar,
  IconButton,
  Popover,
} from '@mui/material'
import { LogOutResponseBody } from '../../../reduxStore/logOut/Model'
import { logOut } from '../../../reduxStore/logOut/logOutSlice'
import { useAppDispatch } from '../../../reduxStore/hooks'
import { useNavigate } from 'react-router-dom'

// ----------------------------------------------------------------------

export default function AccountPopover() {
  const [open, setOpen] = useState(null)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const token = localStorage.getItem('access')
  const fName = localStorage.getItem('firstName')
  const lName = localStorage.getItem('lastName')
  const fullname = fName + ' ' + lName
  const fullName = fullname.toUpperCase()

  const userEmail = localStorage.getItem('email')


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleOpen = (event: any) => {
    setOpen(event.currentTarget)
  }

  const handleClose = () => {
    setOpen(null)
  }
  const logoutBody = {
    access: token,
  } as LogOutResponseBody

  async function handleLogout() {
    await dispatch(logOut(logoutBody))
  }

  async function handleHome() {
    await navigate('/dashboard/app')
  }

  async function handleProfile() {
    await navigate('/userprofile')
  }

  return (
    <>
      <IconButton onClick={handleOpen}>
        <Avatar />
      </IconButton>

      <Popover
        open={Boolean(open)}
        anchorEl={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            p: 0,
            mt: 1.5,
            ml: 0.75,
            width: 180,
            '& .MuiMenuItem-root': {
              typography: 'body2',
              borderRadius: 0.75,
            },
          },
        }}
      >
        <Box sx={{ my: 1.5, px: 2.5 }}>
          <Typography variant='subtitle2' noWrap>
            {fullName}
          </Typography>
          <Typography variant='body2' sx={{ color: 'text.secondary' }} noWrap>
            {userEmail}
          </Typography>
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Stack>
          <MenuItem onClick={handleHome}>Home</MenuItem>
          <MenuItem onClick={handleProfile}>User Profile</MenuItem>
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem onClick={handleLogout} sx={{ m: 1 }}>
          Logout
        </MenuItem>
      </Popover>
    </>
  )
}
