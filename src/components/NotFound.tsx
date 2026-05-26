import { Avatar, Button, Grid, Typography } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import dashboardImage from 'images/notfound.jpg'

function NotFound() {
  const navigate = useNavigate()
  async function handleLogout() {
    await navigate('/dashboard/app')
  }

  return (
    <Grid container direction='row' justifyContent='flex-start' alignItems='flex-start'>
      <Grid item xs={7} mt={12}>
        <Typography variant='h4' align='center' component='p'>
          Something went wrong
        </Typography>
        <Grid item mt={6}>
          <Typography variant='h6' align='center' color='text.secondary' component='p'>
            The page you are looking for might have been removed had its name changed or temporarily
            unavailable.
            <Button
              type='submit'
              variant='contained'
              // sx={{
              //   mt: 3,
              //   background: '#6A1B9A',
              //   color: '#fff',
              //   '&:hover': {
              //     backgroundColor: '#6A1B9A',
              //     color: '#fff',
              //   },
              // }}
              onClick={() => handleLogout()}
            >
              Get back to Home
            </Button>
          </Typography>
        </Grid>
      </Grid>
      <Grid item xs={5} mt={4}>
        <Avatar
          variant={'rounded'}
          alt='The image'
          src={dashboardImage}
          style={{
            width: 700,
            height: 520,
          }}
        />
      </Grid>
    </Grid>
  )
}

export default NotFound
