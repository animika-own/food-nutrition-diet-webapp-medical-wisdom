/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react'
import { WithStyles } from '@mui/styles'
import createStyles from '@mui/styles/createStyles'
import withStyles from '@mui/styles/withStyles'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import MuiDialogContent from '@mui/material/DialogContent'
import MuiDialogActions from '@mui/material/DialogActions'
import {
  Alert,
  Box,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import MWTextField from '../../components/MWTextField'
import MWUploader from '../../components/MWUploader'
import { useNavigate } from 'react-router-dom'

const styles = () =>
  createStyles({
    root: {
      margin: 0,
      padding: '16px',
    },
  })

type Props = {
  addPatientTeamDialogEnable?: boolean | any
  addPatientTeamDialogUpdateState?: boolean | any
}

export interface DialogTitleProps extends WithStyles<typeof styles> {
  id: string
  children: React.ReactNode
  onClose: () => void
}

const DialogContent = withStyles(() => ({
  root: {
    padding: '16px',
  },
}))(MuiDialogContent)

const DialogActions = withStyles(() => ({
  root: {
    margin: 0,
    padding: '8px',
  },
}))(MuiDialogActions)

export default function AddPatientMeal({
  addPatientTeamDialogEnable,
  addPatientTeamDialogUpdateState,
}: Props) {
  //   const dispatch = useDispatch()
  const closeSummaryBanner = () => {
    setAddHealthCampPatientSuccess('')
    setDialogState(false)
  }
  const [addHealthCampPatientSuccess, setAddHealthCampPatientSuccess] = React.useState('')
  const addHealthCampPatientSuccessDiv = addHealthCampPatientSuccess ? (
    <Alert
      variant='outlined'
      severity='success'
      onClose={() => {
        closeSummaryBanner()
      }}
    >
      <Typography>{addHealthCampPatientSuccess}</Typography>
    </Alert>
  ) : (
    ''
  )

  const [dialogState, setDialogState] = React.useState(false)
  const handleDialogClose = () => {
    setDialogState(false)
    addPatientTeamDialogUpdateState(false)
  }
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [patientId, setPatientId] = useState('')

  const [mealType, setMealType] = React.useState('')
  const handleChange = (event: SelectChangeEvent) => {
    setMealType(event.target.value as string)
  }

  const [firstNameError] = useState('')
  const firstNameErrordiv = firstNameError ? (
    <Typography variant='body1'>{firstNameError}</Typography>
  ) : (
    ''
  )
  const [lastNameError] = useState('')
  const lastNameErrordiv = lastNameError ? (
    <Typography variant='body1'>{lastNameError}</Typography>
  ) : (
    ''
  )

  const [imageInfo, setImageInfo] = useState('')
  const updateDataStateFromChild = async (passedval: any) => {
    setImageInfo(passedval)
  }

  const delImgAction = (passeVal: boolean) => {
    console.log('passeVal', passeVal)
  }
  // Get PreviewImg Details
  const viewPreviewImageData = (passedVal: any) => {
    console.log('passedVal', passedVal)
  }
  const navigate = useNavigate()

  const handlePatientMeal = () => {
    navigate('/patientlist')
  }


 

  React.useEffect(() => {
    setDialogState(addPatientTeamDialogEnable)
  }, [addPatientTeamDialogEnable])

  return (
    <div>
      <Dialog
        onClose={() => null}
        aria-labelledby='customized-dialog-title'
        open={dialogState}
        disableEscapeKeyDown
        PaperProps={{
          style: {
            minHeight: '20vh',
            minWidth: '40vw',
            overflow: 'hidden',
          },
        }}
      >
        <DialogTitle id='customized-dialog-title'>
          <Typography variant='h5'>Add Meal</Typography>
          <IconButton
            aria-label='close'
            onClick={handleDialogClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: 'grey',
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Grid
            container
            direction='row'
            justifyContent='flex-start'
            alignItems='flex-start'
            spacing={2}
          >
            <Grid item xs={12} sm={6} md={6}>
              <MWTextField
                label='First Name'
                value={firstName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setFirstName(event.target.value)
                }}
                placeholder='Please First Name'
                id='firstNameId'
                fullWidth
                size='small'
              />
              <Typography mt={1}>{firstNameErrordiv}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <MWTextField
                label='Last Name'
                value={lastName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setLastName(event.target.value)
                }}
                placeholder='Please Last Name'
                id='lastNameId'
                fullWidth
                size='small'
              />
              <Typography mt={1}>{lastNameErrordiv}</Typography>
            </Grid>
            <Grid item>
              <Grid
                container
                direction='column'
                justifyContent='space-between'
                alignItems='stretch'
                spacing={2}
              >
                <Grid item>
                  <FormControl fullWidth>
                    <InputLabel id='demo-simple-select-label'>Meal Type:</InputLabel>
                    <Select
                      labelId='demo-simple-select-label'
                      id='demo-simple-select'
                      value={mealType}
                      label='Meal Type'
                      onChange={handleChange}
                    >
                      <MenuItem value={10}>Breakfast</MenuItem>
                      <MenuItem value={20}>Lunch</MenuItem>
                      <MenuItem value={30}>Snacks</MenuItem>
                      <MenuItem value={30}>Dinner</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item>
                  <MWTextField
                    label='Patient Id'
                    value={patientId}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                      setPatientId(event.target.value)
                    }}
                    placeholder='Please enter patient id'
                    id='patientId'
                    fullWidth
                    size='small'
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item>
              <TextField
                id='outlined-multiline-static'
                label='Enter meal and quantity'
                multiline
                rows={4}
              />
            </Grid>
          </Grid>
          <Grid>
            <MWUploader
              documentType='patienthealthinsurance'
              criteria='Upload a meal photo less than 50 mb.'
              updatedDataState={updateDataStateFromChild}
              visibility={false}
              image={imageInfo}
              deleteImgAction={delImgAction}
              previewImageData={viewPreviewImageData}
            />
          </Grid>
          <Box pt={2}>{addHealthCampPatientSuccessDiv}</Box>
        </DialogContent>
        <DialogActions>
          <Button
            autoFocus
            onClick={() => handlePatientMeal()}
            variant='contained'
            color='primary'
            style={{ fontSize: '12px' }}
          >
            Submit
          </Button>
       
        </DialogActions>
      </Dialog>
    </div>
  )
}
