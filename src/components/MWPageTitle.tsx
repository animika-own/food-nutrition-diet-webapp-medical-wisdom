/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { Chip, Grid, IconButton, Typography } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import RefreshIcon from '@mui/icons-material/Refresh'

type Props = {
  backButton?: boolean | any
  title?: string | any
  enableSubtitle?: boolean | any
  subtitle?: string | any
  enableCount?: boolean | any
  count?: string | any
  reload?: boolean | any
  reloadAction?: boolean | any
}

export default function MWPageTitle({
  backButton,
  title,
  enableSubtitle,
  subtitle,
  enableCount,
  count,
  reload,
  reloadAction,
}: Props) {
  const navigate = useNavigate()
  return (
    <Grid
      container
      direction='row'
      justifyContent='flex-start'
      alignItems='center'
      spacing={1}
      sx={{ marginTop: '25px' }}
    >
      {backButton && (
        <Grid item>
          <IconButton aria-label='fingerprint' onClick={() => navigate(-1)} data-testid='backbtn'>
            <ArrowBackOutlinedIcon />
          </IconButton>
        </Grid>
      )}
      <Grid item sx={{ maxWidth: '600px' }} >
        {title && (
          <Typography variant='h5' fontWeight='bold' data-testid='page-title'>
            {title !== '' ? title : null}
          </Typography>
        )}
        {enableSubtitle && (
          <Typography variant='subtitle1' sx={{ color: '#1E90FF' }} data-testid='subtitle'>
            {subtitle !== '' ? subtitle : null}
          </Typography>
        )}
      </Grid>
      {enableCount && count > 0 && (
        <Grid item data-testid='count'>
          <Chip label={count !== null ? String(count) : '0'} color='primary' size='small' />
        </Grid>
      )}
      {reload && (
        <Grid item>
          <IconButton onClick={() => reloadAction(true)} data-testid='refresh-btn'>
            <RefreshIcon />
          </IconButton>
        </Grid>
      )}
    </Grid>
  )
}
