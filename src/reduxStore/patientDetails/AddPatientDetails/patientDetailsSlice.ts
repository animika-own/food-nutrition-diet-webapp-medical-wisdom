import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { AddPatientDetailsById, AddPatientDetailsRes } from './patientDetailsModel'

type InitialState = {
  loading: boolean
  response: AddPatientDetailsRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as AddPatientDetailsRes,
  error: '',
}

export const addPatientDetailsById = createAsyncThunk<
  AddPatientDetailsRes,
  AddPatientDetailsById
>(
  'patientId/addPatientDetailsById',
  async (payload: AddPatientDetailsById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .post(url.baseUrl + '/patientapp/api/patient/add_patient', payload.body, { headers })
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

const addPatientDetailsReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(addPatientDetailsById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      addPatientDetailsById.fulfilled,
      (state, action: PayloadAction<AddPatientDetailsRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(addPatientDetailsById.rejected, (state) => {
      state.loading = false
      state.response = {} as AddPatientDetailsRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default addPatientDetailsReqSlice.reducer
