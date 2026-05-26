import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { SexualOrientationListById, GetSexualOrientationListRes } from './sexualOrientationModel'

type InitialState = {
  loading: boolean
  response: GetSexualOrientationListRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetSexualOrientationListRes,
  error: '',
}

export const sexualOrientationListById = createAsyncThunk<
  GetSexualOrientationListRes,
  SexualOrientationListById
>(
  'patientId/sexualOrientationListById',
  async (payload: SexualOrientationListById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .get(url.baseUrl + '/patientapp/api/patient/sexualOrientation_dropdown', { headers })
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

const sexualOrientationListReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(sexualOrientationListById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      sexualOrientationListById.fulfilled,
      (state, action: PayloadAction<GetSexualOrientationListRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(sexualOrientationListById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetSexualOrientationListRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default sexualOrientationListReqSlice.reducer
