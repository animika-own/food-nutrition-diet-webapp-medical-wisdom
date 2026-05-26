/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { RootState } from '../../reduxStore/store'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import {
  AddPatientDetailsBody,
  AddPatientDetailsById,
} from '../../reduxStore/patientDetails/AddPatientDetails/patientDetailsModel'
import { addPatientDetailsById } from '../../reduxStore/patientDetails/AddPatientDetails/patientDetailsSlice'
import MWTextField from '../../components/MWTextField'
import MWUploader from '../../components/MWUploader'
import MWPageTitle from '../../components/MWPageTitle'
import {
  Alert,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
  Box,
  TextField,
  Autocomplete,
} from '@mui/material'
import MWMultipleAutocomplete from '../../components/MWMultipleAutoComplete'
import dayjs, { Dayjs } from 'dayjs'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { useAppDispatch, useAppSelector } from '../../reduxStore/hooks'
import { languageListById } from '../../reduxStore/patientDetails/LanguageList/languageListSlice'
import { LanguageListBody } from '../../reduxStore/patientDetails/LanguageList/languageListModel'
import PageLayout from '../../layouts/PageLayout'
import { addBloodGroupById } from '../../reduxStore/patientDetails/BloodGroupList/bloodGroupSlice'
import { GetGenderListById } from '../../reduxStore/patientDetails/GenderList/genderListModel'
import { getGenderListById } from '../../reduxStore/patientDetails/GenderList/genderListSlice'
import { AddBloodGroupById } from '../../reduxStore/patientDetails/BloodGroupList/bloodGroupModel'
import { MaritialStatusListById } from '../../reduxStore/patientDetails/MaritalStatusList/maritalStatuesListModel'
import { maritialStatusListById } from '../../reduxStore/patientDetails/MaritalStatusList/maritalStatusListSlice'
import { patientRelationshipListById } from '../../reduxStore/patientDetails/RelationShipList/relationshipListSlice'
import { PatientRelationshipListById } from '../../reduxStore/patientDetails/RelationShipList/relationshipStatusModel'
import { SexualOrientationListById } from '../../reduxStore/patientDetails/SexualOrientationList/sexualOrientationModel'
import { sexualOrientationListById } from '../../reduxStore/patientDetails/SexualOrientationList/sexualOrientationSlice'
import {
  UpdatePatientDetailsById,
  UpdatePatientDetailsReq,
} from '../../reduxStore/patientDetails/UpdatePatientDetails/UpdatePatientDetailsModel'
import { updatePatientDetailsById } from '../../reduxStore/patientDetails/UpdatePatientDetails/UpdatePatientDetailsSlice'
import MWSnackbar from '../../components/MWSnackbar'

// eslint-disable-next-line no-var, @typescript-eslint/no-var-requires
var utc = require('dayjs/plugin/utc')
dayjs.extend(utc)

export default function PatientDetails() {
  const Bearer = localStorage.getItem('access')
  const navigate= useNavigate()

  const { patientid } = useParams() as { patientid: string }
  const [isEdit, setIsEdit] = useState(patientid !== undefined ? true : false)
  const [isLoading, setIsLoading] = useState(false)

  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(languageListById({ access: Bearer } as LanguageListBody))
    dispatch(addPatientDetailsById({ access: Bearer } as AddPatientDetailsById))
    dispatch(addBloodGroupById({ access: Bearer } as AddBloodGroupById))
    dispatch(getGenderListById({ access: Bearer } as GetGenderListById))
    dispatch(maritialStatusListById({ access: Bearer } as MaritialStatusListById))
    dispatch(patientRelationshipListById({ access: Bearer } as PatientRelationshipListById))
    dispatch(sexualOrientationListById({ access: Bearer } as SexualOrientationListById))
  }, [])
  const [error, setError] = useState('')
  const handleBannerErrorDismiss = () => {
    setError('')
  }
  const [isEnableSubmit, setEnableSubmit] = useState(true)

  // gender list
  const [genderValues, setGenderValues] = useState([] as any[])
  // selected gender list
  const [selectedGen, setSelectedGen] = useState<number | null>(null)
  const genderValueFromChild = (_selectedGenVal: any, newvalue: any) => {
    setSelectedGen(newvalue.value)
  }

  // relationship list
  const [relationValues, setRelationValues] = useState([] as any[])
  // select relationship Values from dropdown
  const [selectedRel, setSelectedRel] = useState<number | null>(null)
  // get selected relationship value from common component
  const relationValueFromChild = async (_selectedRelationValue: any, newvalue: any) => {
    setSelectedRel(newvalue.value)
  }

  // firstName
  const [firstName, setFirstName] = useState('')

  // lastName
  const [lastName, setLastName] = useState('')

  // D.O.B.
  const [selectedDate] = React.useState<Dayjs | null>(dayjs(new Date()))

  // pin code
  const NUMERIC_REGEX = /^(0|[1-9][0-9]*)$/
  const [textValue, setPin] = useState('')

  // blood group list
  const [bloodGroupValues, setBloodGroupValues] = useState([] as any[])
  // select bloodGroup Values from dropdown
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<number | null>(null)
  // get blood group from child component
  const bloodGrpValueFromChild = async (_selectedBloodGroupVal: any, newvalue: any) => {
    setSelectedBloodGroup(newvalue.value)
  }

  // show city
  const [city, setCity] = useState('')

  // show guardian
  const [guardian, setGuardian] = useState('')

  // maritalStatus list
  const [maritalStatusValues, setMaritalStatusValues] = useState([] as any[])
  // select MaritalStatusValues from dropdown
  const [selectedMaritalStatus, setSelectedMaritalStatus] = useState<number | null>(null)
  const maritalStatusValueFromChild = async (_selectedMaritalStatus: any, newvalue: any) => {
    setSelectedMaritalStatus(newvalue.value)
  }

  // sexual Orientation list
  const [sexualOrientationValues, setSexualOrientationValues] = useState([] as any[])
  // selected sexual Orientation Value from dropdown
  const [selectedSexualOrientation, setSelectedSexualOrientation] = useState<number | null>(null)
  // get sexual Orientation Value from child
  const sexValueFromChild = async (_selectedSexualOrientationVal: any, newvalue: any) => {
    setSelectedSexualOrientation(newvalue.value)
  }

  // language list
  const [language, setLanguage] = useState([] as any[])
  // selected language Value (Multiple) from dropdown
  const [languageSelected, setLanguageSelected] = useState([])
  const languageValueFromChild = async (selectedMultiLanguageVal: any) => {
    setLanguageSelected(selectedMultiLanguageVal)
  }
  const [chooseLang, SetChooseLang] = useState([] as any)
  const [addedLang] = useState([] as any)

  // Phone Number
  const [phoneNo, setPhoneNo] = useState('')

  // upload image
  const [imageId, setImageId] = useState('')
  const [imageInfo] = useState('')
  const [checkImgUpload, setCheckImgUpload] = useState(false)
  const [delImg, setDelImg] = useState(false)
  // delete selected image from image uploader
  const delImgAction = (passeVal: boolean) => {
    setDelImg(passeVal)
  }
  // Get PreviewImg Details
  const viewPreviewImageData = (passedVal: any) => {
    // console.log("passedVal", passedVal);
    setCheckImgUpload(passedVal)
  }
  const updateDataStateFromChild = async (selectedImgId: any) => {
    setImageId(selectedImgId)
  }
  const govtImgId = ''

  // get govt. id card number
  const [govtIdNumber] = useState('')
  // get selected govt. id card type
  const [selectedIdProofType] = useState<number | null>(null)

  const demographicsBody = {
    gender: selectedGen!,
    relationship: selectedRel!,
    firstname: firstName,
    lastname: lastName,
    dob: dayjs(selectedDate!).format('YYYY-MM-DDTHH:mm:ssZ'),
    pincode: textValue,
    bloodGroup: selectedBloodGroup!,
    city: city,
    guardianName: guardian!,
    maritialStatusId: selectedMaritalStatus!,
    sexualorientationId: selectedSexualOrientation!,
    languageId: chooseLang,
    phone: phoneNo,
    govtIdNumber: govtIdNumber!,
    govtIdImage: String(govtImgId)!,
    govtIdType: selectedIdProofType === null ? selectedIdProofType : String(selectedIdProofType)!,
  } as AddPatientDetailsBody

  const patientDetailsBody = {
    body: demographicsBody,
    access: Bearer!,
  } as AddPatientDetailsById

  // Call Gender List store
  const getPatientGenderListRes = useAppSelector((state: RootState) => state.genderListStatus)
  // take following actions when Gender list api store updated
  useEffect(
    () => {
      setIsLoading(getPatientGenderListRes?.loading)
      if (getPatientGenderListRes?.response?.genderList !== undefined) {
        setGenderValues(getPatientGenderListRes?.response?.genderList)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [getPatientGenderListRes],
  )

  // Call Relationship list store
  const getPatientRelationshipListRes = useAppSelector(
    (state: RootState) => state.relationshipStatus,
  )
  // take following actions when Relationship list api store updated
  useEffect(() => {
    if (getPatientRelationshipListRes?.response?.patientRelationshipList !== undefined) {
      setRelationValues(getPatientRelationshipListRes?.response?.patientRelationshipList)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getPatientRelationshipListRes])

  // Call Blood Group List store
  const getPatientBloodGroupListRes = useAppSelector((state: RootState) => state.bloodGroupStatus)
  // take following actions when Blood group list api store updated
  useEffect(() => {
    if (getPatientBloodGroupListRes?.response?.bloodGroupList !== undefined) {
      setBloodGroupValues(getPatientBloodGroupListRes?.response?.bloodGroupList)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getPatientBloodGroupListRes])

  // Call Marital Status List store
  const getPatientMaritalListRes = useAppSelector((state: RootState) => state.maritalStatus)
  // take following actions when Marital Status list api store updated
  useEffect(() => {
    if (getPatientMaritalListRes?.response?.maritialStatusList !== undefined) {
      setMaritalStatusValues(getPatientMaritalListRes?.response?.maritialStatusList)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getPatientMaritalListRes])

  // Call Sexual Orientation List store
  const getPatientSexualOrientationRes = useAppSelector(
    (state: RootState) => state.sexualOrientationListStatus,
  )
  // take following actions when Sexual Orientations list api store updated
  useEffect(() => {
    if (getPatientSexualOrientationRes?.response?.sexualOrientationList !== undefined) {
      setSexualOrientationValues(getPatientSexualOrientationRes?.response?.sexualOrientationList)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getPatientSexualOrientationRes])

  // Call Language List store
  const getPatientLanguageListRes = useAppSelector((state: RootState) => state.languageList)
  // take following actions when language list api store updated
  useEffect(() => {
    if (getPatientLanguageListRes?.response?.languageList !== undefined) {
      setLanguage(getPatientLanguageListRes?.response?.languageList)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getPatientLanguageListRes])

  // take actions when language list dropdown value updated
  useEffect(() => {
    let multiLang = languageSelected?.map((item: any) => item.value)
    SetChooseLang(multiLang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [languageSelected])

  const [patientDemographicsDetailsAPIMsg, setPatientDemographicsDetailsAPIMsg] = useState('')
  const [patientDemographicsDetailsAPIMsgType, setPatientDemographicsDetailsAPIMsgType] =
    useState('success')

  // Call Govt Id type store
  const getGovtIDProofStoreValue = useAppSelector((state: RootState) => state.govtIdProof)
  // Get Govt. ID List
  useEffect(() => {
    setIsLoading(getGovtIDProofStoreValue?.loading)
    if (getGovtIDProofStoreValue?.error !== '') {
      setPatientDemographicsDetailsAPIMsg(getGovtIDProofStoreValue?.error)
      setPatientDemographicsDetailsAPIMsgType('error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getGovtIDProofStoreValue])

  const isFirstName = firstName
  const isLastName = lastName

  const addHealthRecord = () => {
    if (patientid) {
      if (patientid) {
        // Edit Patient Details
        if (!isFirstName.trim()) {
          setError('First name should not be empty')
          return
        } else if (!isLastName.trim()) {
          setError('Last name should not be empty.')
          return
        } else if (selectedGen === null) {
          setError('Gender should not be empty')
          return
        } else if (selectedDate === null) {
          setError('Date of Birth should not be empty')
          return
        } else if (new RegExp('^[1-9][0-9]{5}$').test(textValue.toString()) === false) {
          setError('Please enter valid Pincode')
        } else {
          if (Bearer) {
            if (delImg) {
              setError('')
              // When user delete image
              delete demographicsBody.govtIdImage
              let deleteImgPayload = Object.assign(demographicsBody, {
                healthRecordId: patientid,
                patientImageId: '-1',
              }) as UpdatePatientDetailsReq
              dispatch(
                updatePatientDetailsById({ body: deleteImgPayload } as UpdatePatientDetailsById),
              )
            } else {
              if (imageId !== undefined) {
                setError('')
                // when user add new image
                delete demographicsBody.govtIdImage
                let addImgPayload = Object.assign(demographicsBody, {
                  healthRecordId: patientid,
                  patientImageId: String(imageId),
                }) as UpdatePatientDetailsReq
                dispatch(
                  updatePatientDetailsById({ body: addImgPayload } as UpdatePatientDetailsById),
                )
              } else {
                setError('')
                // when user edit other details
                delete demographicsBody.govtIdImage
                let updateWithoutImg = Object.assign(demographicsBody, {
                  healthRecordId: patientid,
                }) as UpdatePatientDetailsReq
                dispatch(
                  updatePatientDetailsById({ body: updateWithoutImg } as UpdatePatientDetailsById),
                )
              }
            }
          }
        }
      } else {
        // Create / Add Patient Details
        if (!isFirstName.trim()) {
          setError('First name should not be empty')
          return
        } else if (!isLastName.trim()) {
          setError('Last name should not be empty.')
          return
        } else if (selectedGen === null) {
          setError('Gender should not be empty')
          return
        } else if (selectedDate === null) {
          setError('Date of Birth should not be empty')
          return
        } else if (new RegExp('^[1-9][0-9]{5}$').test(textValue.toString()) === false) {
          setError('Please enter valid Pin code')
        } else {
          if (Bearer) {
            if (imageId === undefined) {
              setError('')
              // When user does not upload image on patient creation
              dispatch(addPatientDetailsById(patientDetailsBody))
            }
          }
        }
      }
    }
    navigate('/patientinformation')  }

  // //// *********** Main Demographics Layout ********* ///////////
  const formBody = (
    <React.Fragment>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Grid
            container
            direction='column'
            justifyContent='center'
            alignItems='stretch'
            spacing={3}
          >
            <Grid item>
              <MWTextField
                label='First Name'
                required
                placeholder='Enter Patient First Name'
                value={firstName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setFirstName(event.target.value)
                }}
                disabled={isEdit}
                fullWidth
                size='small'
              />
            </Grid>
            <Grid item>
              <MWTextField
                label='Last Name'
                required
                placeholder='Enter Patient Last Name'
                value={lastName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setLastName(event.target.value)
                }}
                disabled={isEdit}
                fullWidth
                size='small'
              />
            </Grid>
            <Grid item>
              <Autocomplete
                value={genderValues.find((element: any) => element.value === selectedGen) || null}
                id='templateId'
                options={genderValues}
                onChange={(event: any, newValue: any) => {
                  genderValueFromChild(event, newValue)
                }}
                renderInput={(params) => (
                  <TextField {...params} placeholder='Gender' size='small' />
                )}
                disabled={isEdit}
                getOptionLabel={(option) => `${option.label}`}
              />
            </Grid>
            <Grid item>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker label='Basic date picker' />
              </LocalizationProvider>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6}>
          <MWUploader
            documentType='patient-image'
            criteria='Document size should be maximum 10MB.'
            updatedDataState={updateDataStateFromChild}
            title='Update patient image'
            visibility={isEdit}
            imageUrl={imageInfo}
            deleteImgAction={delImgAction}
            previewImageData={viewPreviewImageData}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <MWTextField
            label='Phone Number'
            placeholder='Enter phone number'
            value={phoneNo}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              const value = event.target.value
              if (value !== '' && !NUMERIC_REGEX.test(value)) {
                return
              }
              setPhoneNo(value)
            }}
            disabled={isEdit}
            fullWidth
            size='small'
            type='text'
            inputProps={{ maxLength: 10, minLength: 10 }}
            error={phoneNo !== '' && phoneNo.length !== 10 ? true : false}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Autocomplete
            value={relationValues.find((element: any) => element.value === selectedRel) || null}
            id='templateId'
            options={relationValues}
            onChange={(event: any, newValue: any) => {
              relationValueFromChild(event, newValue)
            }}
            renderInput={(params) => (
              <TextField {...params} placeholder='Relationship' size='small' />
            )}
            disabled={isEdit}
            getOptionLabel={(option) => `${option.label}`}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <MWTextField
            label='Guardian'
            placeholder='Enter guardian'
            value={guardian}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              setGuardian(event.target.value)
            }}
            disabled={isEdit}
            fullWidth
            size='small'
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Autocomplete
            value={
              bloodGroupValues.find((element: any) => element.value === selectedBloodGroup) || null
            }
            id='templateId'
            options={bloodGroupValues}
            onChange={(event: any, newValue: any) => {
              bloodGrpValueFromChild(event, newValue)
            }}
            renderInput={(params) => (
              <TextField {...params} placeholder='Blood Group' size='small' />
            )}
            disabled={isEdit}
            getOptionLabel={(option) => `${option.label}`}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <MWMultipleAutocomplete
            placeHolder='Preferred Language'
            listvalue={language}
            selectedItem={addedLang}
            dropdownValue={languageValueFromChild}
            visibility={isEdit}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Autocomplete
            value={
              maritalStatusValues.find((element: any) => element.value === selectedMaritalStatus) ||
              null
            }
            id='templateId'
            options={maritalStatusValues}
            onChange={(event: any, newValue: any) => {
              maritalStatusValueFromChild(event, newValue)
            }}
            renderInput={(params) => (
              <TextField {...params} placeholder='Marital Status' size='small' />
            )}
            disabled={isEdit}
            getOptionLabel={(option) => `${option.label}`}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Autocomplete
            value={
              sexualOrientationValues.find(
                (element: any) => element.value === selectedSexualOrientation,
              ) || null
            }
            id='templateId'
            options={sexualOrientationValues}
            onChange={(event: any, newValue: any) => {
              sexValueFromChild(event, newValue)
            }}
            renderInput={(params) => (
              <TextField {...params} placeholder='Sexual Orientation' size='small' />
            )}
            disabled={isEdit}
            getOptionLabel={(option) => `${option.label}`}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <MWTextField
            label='City'
            placeholder='Enter city name'
            value={city}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              setCity(event.target.value)
            }}
            disabled={isEdit}
            fullWidth
            size='small'
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <MWTextField
            label='Pin code'
            placeholder='Enter pin code'
            value={textValue}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              const value = event.target.value
              if (value !== '' && !NUMERIC_REGEX.test(value)) {
                return
              }
              setPin(value)
            }}
            disabled={isEdit}
            fullWidth
            size='small'
            type='text'
            inputProps={{ maxLength: 6, minLength: 6 }}
            required
            error={textValue !== '' && textValue.length !== 6 ? true : false}
          />
        </Grid>

        <Grid item xs={12} sm={12}>
          {error !== '' && error !== undefined ? (
            <Box my={2}>
              <Alert onClose={handleBannerErrorDismiss} severity='error'>
                <Typography>{error}</Typography>
              </Alert>
            </Box>
          ) : null}
        </Grid>
      </Grid>
    </React.Fragment>
  )
  // //// *********** ADD ********* ///////////
  const ActualPageMarkup = (
    // edit health record part.........
    <React.Fragment>
      {patientid ? (
        <Box>
          <Card>
            <CardContent>{formBody}</CardContent>
            <CardActions>
              <Grid
                container
                direction='row'
                justifyContent='flex-end'
                alignItems='flex-end'
                spacing={2}
              >
                <Grid item>
                  <Button
                    size='large'
                    variant='outlined'
                    onClick={() => {
                      setIsEdit((isEdit) => !isEdit)
                      setEnableSubmit((isEnableSubmit) => !isEnableSubmit)
                    }}
                  >
                    {isEdit ? 'Edit' : 'Cancel'}
                  </Button>
                </Grid>
                <Grid item>
                  <Button
                    size='large'
                    variant='contained'
                    disabled={isEnableSubmit}
                    onClick={() => {
                      addHealthRecord()
                    }}
                  >
                    Update
                  </Button>
                </Grid>
              </Grid>
            </CardActions>
          </Card>
        </Box>
      ) : (
        // add health record part.........
        <Grid
          container
          direction='row'
          justifyContent='space-between'
          alignItems='stretch'
          spacing={2}
        >
          <Grid item xs={12} sm={8} md={8} lg={8} xl={8}>
            <Card>
              <CardContent>{formBody}</CardContent>
              <CardActions>
                <Grid container direction='row' justifyContent='flex-end' alignItems='flex-end'>
                  <Grid item>
                    <Button
                      size='large'
                      variant='contained'
                      onClick={() => addHealthRecord()}
                      sx={{ textTransform: 'none' }}
                      disabled={isLoading || checkImgUpload}
                    >
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  )

  return (
    <Box>
      <PageLayout>
        <MWPageTitle backButton={true} title={'Add Patient'} />
        {ActualPageMarkup}
      </PageLayout>
      {patientDemographicsDetailsAPIMsg !== undefined && patientDemographicsDetailsAPIMsg !== '' ? (
        <MWSnackbar
          msg={patientDemographicsDetailsAPIMsg}
          type={patientDemographicsDetailsAPIMsgType}
        />
      ) : null}
    </Box>
  )
}
