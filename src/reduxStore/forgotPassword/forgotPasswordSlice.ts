import axios from 'axios'
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import Url from '../../APIConfig'
import { ForgotPasswordParam, ForgotPasswordResponse } from './Model'
import { setupInterceptorsTo } from '../Authentication/Interceptors'

type InitialState = {
  loading: boolean
  response: ForgotPasswordResponse
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as ForgotPasswordResponse,
  error: '',
}
const headers = {
  Accept: 'application/json',
  'Content-type': 'application/json',
}

export const forgotPassword = createAsyncThunk<ForgotPasswordResponse, ForgotPasswordParam>(
  'forgotPassword/forgotPassword',
  async (param: ForgotPasswordParam, {rejectWithValue}) => {
    return await setupInterceptorsTo(axios)
      .get(Url.baseUrl + `/api/user/password/reset/${param.email}/`, { headers })
      .then((response) => response.data)
      .catch((error) =>
        rejectWithValue(error?.response?.data?.message !== undefined
          ? error?.response?.data?.message
          : 'Something went wrong'),
      )
  },
)

const forgotPasswordSlice = createSlice({
  name: 'forgotPassword',
  initialState,
  reducers: {
    clearMessage: (state) => {
      state.error = ''
    }
  },
  extraReducers: (builder) => {
    builder.addCase(forgotPassword.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      forgotPassword.fulfilled,
      (state, action: PayloadAction<ForgotPasswordResponse>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(forgotPassword.rejected, (state, action) => {
      state.loading = false
      state.response = {} as ForgotPasswordResponse
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      state.error = String(action.error.message)
    })
  },
})

export const {clearMessage}= forgotPasswordSlice.actions

export default forgotPasswordSlice.reducer
