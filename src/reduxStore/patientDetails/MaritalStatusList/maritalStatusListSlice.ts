import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { MaritialStatusListById, GetMaritalListListRes } from './maritalStatuesListModel'

type InitialState = {
  loading: boolean
  response: GetMaritalListListRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetMaritalListListRes,
  error: '',
}

export const maritialStatusListById = createAsyncThunk<
  GetMaritalListListRes,
  MaritialStatusListById
>(
  'patientId/maritialStatusListById',
  async (payload: MaritialStatusListById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .get(url.baseUrl + '/patientapp/api/patient/maritial_list_dropdown', {
        headers,
      })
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

const maritialStatusListReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(maritialStatusListById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      maritialStatusListById.fulfilled,
      (state, action: PayloadAction<GetMaritalListListRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(maritialStatusListById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetMaritalListListRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default maritialStatusListReqSlice.reducer
