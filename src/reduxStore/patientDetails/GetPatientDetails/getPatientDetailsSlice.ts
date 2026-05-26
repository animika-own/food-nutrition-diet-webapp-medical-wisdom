import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { GetPersonalDetailsById, GetPatientDetailsByPtIdRes } from './getPatientDetailsModel'

type InitialState = {
  loading: boolean
  response: GetPatientDetailsByPtIdRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetPatientDetailsByPtIdRes,
  error: '',
}

export const getPersonalDetailsById = createAsyncThunk<
  GetPatientDetailsByPtIdRes,
  GetPersonalDetailsById
>(
  'patientId/getPersonalDetailsById',
  async (payload: GetPersonalDetailsById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .post(url.baseUrl + '/patientapp/api/patient/get_patient_demographics_details', payload.body, { headers })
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

const getPersonalDetailsReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getPersonalDetailsById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      getPersonalDetailsById.fulfilled,
      (state, action: PayloadAction<GetPatientDetailsByPtIdRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(getPersonalDetailsById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetPatientDetailsByPtIdRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default getPersonalDetailsReqSlice.reducer
