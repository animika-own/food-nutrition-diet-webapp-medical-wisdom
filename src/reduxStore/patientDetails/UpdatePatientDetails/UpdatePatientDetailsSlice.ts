import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../../reduxStore/Authentication/Interceptors'
import url from '../../../APIConfig'
import { UpdatePatientDetailsById, UpdateDetailsByPatientIdRes } from './UpdatePatientDetailsModel'

type InitialState = {
  loading: boolean
  response: UpdateDetailsByPatientIdRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as UpdateDetailsByPatientIdRes,
  error: '',
}

export const updatePatientDetailsById = createAsyncThunk<
  UpdateDetailsByPatientIdRes,
  UpdatePatientDetailsById
>(
  'patientId/updatePatientDetailsById',
  async (payload: UpdatePatientDetailsById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .post(
        url.baseUrl + '/patientapp/api/patient/edit_patient_demographics_details',
        payload.body,
        { headers },
      )
      .then((response) => response.data)
      .catch((error) => {
        rejectWithValue(
          error?.response?.data !== undefined
            ? error?.response?.data?.message !== undefined
              ? error?.response?.data?.message
              : 'Something went wrong'
            : 'Something went wrong',
        )
      })
  },
)

const UpdatePatientDetailsReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(updatePatientDetailsById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      updatePatientDetailsById.fulfilled,
      (state, action: PayloadAction<UpdateDetailsByPatientIdRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(updatePatientDetailsById.rejected, (state) => {
      state.loading = false
      state.response = {} as UpdateDetailsByPatientIdRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default UpdatePatientDetailsReqSlice.reducer
