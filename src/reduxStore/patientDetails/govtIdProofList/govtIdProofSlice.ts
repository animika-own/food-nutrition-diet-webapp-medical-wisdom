import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { GovtIdProofById, GovtIdProofResponse } from './govtIdProofModel'

type InitialState = {
  loading: boolean
  response: GovtIdProofResponse
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GovtIdProofResponse,
  error: '',
}

export const govtIdProofById = createAsyncThunk<
  GovtIdProofResponse,
  GovtIdProofById
>(
  'patientId/govtIdProofById',
  async (payload: GovtIdProofById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .post(url.baseUrl + '/indivoapp/api/govtIdType/dropdown_list', payload.body, { headers })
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

const govtIdProofReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(govtIdProofById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      govtIdProofById.fulfilled,
      (state, action: PayloadAction<GovtIdProofResponse>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(govtIdProofById.rejected, (state) => {
      state.loading = false
      state.response = {} as GovtIdProofResponse
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default govtIdProofReqSlice.reducer
