import { configureStore } from '@reduxjs/toolkit'
import forgotPasswordSlice from './forgotPassword/forgotPasswordSlice'
import loginSlice from './jwtAdminLogIn/loginSlice'
import logOutSlice from './logOut/logOutSlice'
import otpGenerateSlice from './otpGeneration/otpGenerateSlice'
import otpLoginSlice from './otpLogin/otpLoginSlice'
import signupSlice from './signup/signupSlice'
import addBloodgroupReqSlice from './patientDetails/BloodGroupList/bloodGroupSlice'
import genderListReqSlice from './patientDetails/GenderList/genderListSlice'
import getPersonalDetailsReqSlice from './patientDetails/GetPatientDetails/getPatientDetailsSlice'
import govtIdProofReqSlice from './patientDetails/govtIdProofList/govtIdProofSlice'
import languageListReqSlice from './patientDetails/LanguageList/languageListSlice'
import maritialStatusListReqSlice from './patientDetails/MaritalStatusList/maritalStatusListSlice'
import addPatientDetailsReqSlice from './patientDetails/AddPatientDetails/patientDetailsSlice'
import sexualOrientationListReqSlice from './patientDetails/SexualOrientationList/sexualOrientationSlice'
import UpdatePatientDetailsReqSlice from './patientDetails/UpdatePatientDetails/UpdatePatientDetailsSlice'
import imageUploadReqSlice from './patientDetails/ImageUpload/imageUploadSlice'
import adminLoginDetailsSlice from './jwtAdminLogIn/adminLoginDetails/adminLoginSlice'
import addPatientListReqSlice from './PatientList/patientListSlice'
import addRelationshipReqSlice from './patientDetails/RelationShipList/relationshipListSlice'

const store = configureStore({
  reducer: {
    signup: signupSlice,
    otpGenerate: otpGenerateSlice,
    otplogin: otpLoginSlice,
    login: loginSlice,
    jwtadminlogin: adminLoginDetailsSlice,
    logout: logOutSlice,
    forgotPassword: forgotPasswordSlice,
    addPatientStatus: addPatientDetailsReqSlice,
    bloodGroupStatus: addBloodgroupReqSlice,
    genderListStatus: genderListReqSlice,
    getPersonalDetailsStatus: getPersonalDetailsReqSlice,
    govtIdProof: govtIdProofReqSlice,
    languageList: languageListReqSlice,
    maritalStatus: maritialStatusListReqSlice,
    relationshipStatus: addRelationshipReqSlice,
    sexualOrientationListStatus: sexualOrientationListReqSlice,
    UpdatePatientDetailsStatus: UpdatePatientDetailsReqSlice,
    imageUploadStatus: imageUploadReqSlice,
    allPatientListValue: addPatientListReqSlice,
  },
})

export default store
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, alerts: AlertsState}
export type AppDispatch = typeof store.dispatch


