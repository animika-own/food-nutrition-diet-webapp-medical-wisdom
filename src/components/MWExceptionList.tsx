import { Box, Grid, Typography } from '@mui/material'
import * as React from 'react'
import DescriptionIcon from '@mui/icons-material/Description'
export default function MWExceptionList() {
  return (
    <Box>
      <Grid
        container
        direction='row'
        justifyContent='flex-start'
        alignItems='flex-start'
        spacing={2}
      >
        <Grid item>
          <DescriptionIcon color='primary' />
        </Grid>
        <Grid item>
          <Typography variant='subtitle1' color='primary'>
            No content available!
          </Typography>
        </Grid>
      </Grid>
    </Box>
  )
}
