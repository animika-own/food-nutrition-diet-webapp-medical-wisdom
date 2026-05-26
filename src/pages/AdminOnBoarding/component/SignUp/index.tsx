import { Box, Stack } from '@mui/material'
import React from 'react'
import { OtpGenerateBody } from 'reduxStore/otpGeneration/Model'
import { Otp } from '../../../../reduxStore/otpGeneration/otpGenerateSlice'
import OtpGeneration from '../../../../pages/AdminOnBoarding/component/SigninOtp/component/OtpGeneration'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../../../../reduxStore/store'
import { useAppSelector } from '../../../../reduxStore/hooks'
import Signup from './component/Signup'
import OnboardingLayout from '../../../../layouts/OnboardingLayout'

interface EmailOrPhValue {
  email: string
}

export default function Index() {
  const dispatch = useDispatch<AppDispatch>()
  const OtpGenerateValue = useAppSelector((state) => state.otpGenerate)
  const OtpLoginValue = useAppSelector((state) => state.otplogin)

  const [emailorph,setEmailOrPh] = React.useState('')
  const [bannerState, setBannerState] = React.useState(false)

  const updateDataStateFromChild = async (passedval: EmailOrPhValue) => {
    setEmailOrPh(passedval.email)
    await dispatch(Otp(passedval as OtpGenerateBody))
    setBannerState(true)
  }

  React.useEffect(() => {
    console.log('RESPONSE', OtpLoginValue)
  }, [OtpLoginValue])

  return (
    <OnboardingLayout>
    <Stack direction='column' justifyContent='center' alignItems='stretch'>
      <Box mx={4}>
        <OtpGeneration
          updatedDataState={updateDataStateFromChild}
          loadingState={OtpGenerateValue.loading}
          bannerState={bannerState}
          responseStatus={OtpGenerateValue.response.status}
          responseMsg={OtpGenerateValue.response.message}
          responseErrorMsg={OtpGenerateValue.error}
        />
        <Signup emailorph={emailorph} responseStatus={OtpGenerateValue.response.status} />
      </Box>
    </Stack>
    </OnboardingLayout>
  )
}
