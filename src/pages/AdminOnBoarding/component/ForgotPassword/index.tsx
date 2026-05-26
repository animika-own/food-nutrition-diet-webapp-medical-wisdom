import * as React from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { Grid, IconButton, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';

interface Props {
  dialogState?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateDialogState?: any
}

export default function FormDialog({ dialogState, updateDialogState }: Props) {
  const [open, setOpen] = React.useState(false)
  const handleClose = () => {
    updateDialogState(false)
  }

  React.useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    setOpen(dialogState!)
  }, [dialogState])

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>
        <Grid container direction='row' justifyContent='space-between' alignItems='flex-start'>
          <Grid item>
            <Typography variant='h6'>Forgot Password</Typography>
          </Grid>
          <Grid item>
            <IconButton
              aria-label='close'
              onClick={handleClose}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                color: (theme) => theme.palette.grey[500],
              }}
            >
              <CloseIcon />
            </IconButton>
          </Grid>
        </Grid>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          Please enter your email address here. We will send you a temporary password.
        </DialogContentText>
        <TextField
          autoFocus
          margin='dense'
          id='name'
          label='Email Address'
          type='email'
          fullWidth
          variant='outlined'
        />
      </DialogContent>
      <DialogActions>
        <Button variant='outlined' onClick={handleClose}>
          Cancel
        </Button>
        <Button variant='contained' onClick={handleClose}>
          Send
        </Button>
      </DialogActions>
    </Dialog>
  )
}
