import axios from 'axios'
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import Url from '../../APIConfig'
import { LogOutResponseBody, LogOutResponse } from './Model'
import { setupInterceptorsTo } from '../Authentication/Interceptors'

type InitialState = {
  loading: boolean
  response: LogOutResponse
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as LogOutResponse,
  error: '',
}

export const logOut = createAsyncThunk<LogOutResponse, LogOutResponseBody>(
  'logOut/logOut',
  async (payload: LogOutResponseBody, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Token ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .post(Url.baseUrl + '/logout', payload, { headers })
      .then((response) => response.data)
      .catch((error) =>
        rejectWithValue(
          error?.response?.data?.message !== undefined
            ? error?.response?.data?.message
            : 'Something went wrong',
        ),
      )
  },
)

const logOutSlice = createSlice({
  name: 'logout',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(logOut.pending, (state) => {
      state.loading = true
    })
    builder.addCase(logOut.fulfilled, (state, action: PayloadAction<LogOutResponse>) => {
      state.loading = false
      state.response = action.payload
      state.error = ''
      localStorage.clear()
    })
    builder.addCase(logOut.rejected, (state, action) => {
      state.loading = false
      state.response = {} as LogOutResponse
      state.error = String(action.error.message)
      localStorage.clear()
    })
  },
})

export default logOutSlice.reducer
