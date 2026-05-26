import * as React from 'react'
import {
  Card,
  Grid,
  Typography,
  CardActions,
  Button,
  CardHeader,
  CardContent,
  Stack,
  Avatar,
} from '@mui/material'
import { useSelector } from 'react-redux'
import { RootState } from '../../reduxStore/store'
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'

export default function PatientInformation() {
  const navigate = useNavigate()
  const patientFullInformation = useSelector((state: RootState) => state.getPersonalDetailsStatus)

  const patientGender = useSelector((state: RootState) => state.genderListStatus)

  const patientRelation = useSelector((state: RootState) => state.relationshipStatus)

  const patientLanguage = useSelector((state: RootState) => state.languageList)
  const patientSexualOrientation = useSelector(
    (state: RootState) => state.sexualOrientationListStatus,
  )
  const patientBloodGroup = useSelector((state: RootState) => state.bloodGroupStatus)
  const patientMaritalStatus = useSelector((state: RootState) => state.maritalStatus)

  const handleDemographicToggle = () => {
    navigate('/patientdetails')
  }

  const handleBack = () => {
    navigate('/patientlist')
  }

  return (
    <Card style={{ borderRadius: 20 }}>
      <CardHeader
        title={
          <Grid container direction='row' justifyContent='flex-start' alignItems='flex-start'>
            <Grid item>
              <Typography variant='h6' sx={{ fontWeight: 'bold' }} data-testid='patientdetails'>
                Patient Details
              </Typography>
            </Grid>
          </Grid>
        }
      />
      <CardContent>
        <Grid container direction='row' justifyContent='space-between' alignItems='center'>
          <Grid item xs={12} sm={6} md={8} lg={8}>
            <Stack direction='row' justifyContent='flex-start' alignItems='stretch' spacing={2}>
              <Stack direction='column' justifyContent='center' alignItems='flex-start' spacing={2}>
                <Typography style={{ fontWeight: 'bold' }}>Name:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Gender:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Age:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Phone Number:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Guardian:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Preferred Language:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Sexual Orientation:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Pincode:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Relationship:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Blood Group:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>Marital Status:</Typography>
                <Typography style={{ fontWeight: 'bold' }}>City:</Typography>
              </Stack>
              <Stack direction='column' justifyContent='center' alignItems='flex-start' spacing={1}>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientFullInformation?.response?.personalDetails?.firstname !== undefined &&
                  patientFullInformation?.response?.personalDetails?.lastname !== undefined
                    ? patientFullInformation?.response?.personalDetails?.firstname +
                      ' ' +
                      patientFullInformation?.response?.personalDetails?.lastname
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientGender?.response?.body?.label !== undefined
                    ? ' ' + patientGender?.response?.body?.label + ' '
                    : null}
                </Typography>
                <Typography variant='h6' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientFullInformation?.response?.personalDetails?.dob !== null ||
                  patientFullInformation?.response?.personalDetails?.dob !== ''
                    ? localStorage.getItem('togglename') === 'true'
                      ? dayjs(new Date()).diff(
                          patientFullInformation?.response?.personalDetails?.dob,
                          'year',
                        )
                      : dayjs(new Date()).diff(
                          patientFullInformation?.response?.personalDetails?.dob,
                          'year',
                        ) + ' years old '
                    : ''}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientFullInformation?.response?.personalDetails?.phone !== undefined
                    ? patientFullInformation?.response?.personalDetails?.phone
                    : null}
                </Typography>

                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientFullInformation?.response?.personalDetails?.guardianName !== undefined
                    ? patientFullInformation?.response?.personalDetails?.guardianName
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientLanguage?.response.languageList !== undefined
                    ? ' ' + patientLanguage?.response.languageList + ' '
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientSexualOrientation?.response?.sexualOrientationList !== undefined
                    ? ' ' + patientSexualOrientation?.response.sexualOrientationList + ' '
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientFullInformation?.response?.personalDetails?.pincode !== undefined
                    ? patientFullInformation?.response?.personalDetails?.pincode
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientRelation?.response?.patientRelationshipList !== undefined
                    ? ' ' + patientRelation?.response?.patientRelationshipList + ' '
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientBloodGroup?.response?.bloodGroupList !== undefined
                    ? ' ' + patientBloodGroup?.response?.bloodGroupList + ' '
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientMaritalStatus?.response?.maritialStatusList !== undefined
                    ? ' ' + patientMaritalStatus?.response?.maritialStatusList + ' '
                    : null}
                </Typography>
                <Typography variant='h5' color='primary' style={{ fontWeight: 'bold' }}>
                  {patientFullInformation?.response?.personalDetails?.city !== undefined
                    ? patientFullInformation?.response?.personalDetails?.city
                    : null}
                </Typography>
              </Stack>
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Avatar sx={{ width: 120, height: 120 }} />
          </Grid>
        </Grid>
      </CardContent>
      <CardActions>
        <Grid container direction='row' justifyContent='space-between' alignItems='center'>
          <Grid item>
            <Button
              variant='text'
              data-testid='backtolist'
              sx={{ textTransform: 'none' }}
              onClick={() => handleBack()}
              startIcon={<ArrowBackIcon />}
            >
              Back to list
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant='text'
              data-testid='addpatient'
              endIcon={<ArrowRightAltIcon />}
              sx={{ textTransform: 'none' }}
              onClick={() => handleDemographicToggle()}
            >
              Add Patient
            </Button>
          </Grid>
        </Grid>
      </CardActions>
    </Card>
  )
}
