import axios from 'axios'
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import { LoginBody, GetAdminDetailsRes } from './adminLoginModel'
import url from '../../../APIConfig'

type InitialState = {
  loading: boolean
  adminLoginDetailsRes: GetAdminDetailsRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  adminLoginDetailsRes: {} as GetAdminDetailsRes,
  error: '',
}

// Generates pending, fulfilled and rejected action types
export const fetchAdminLoginDetails = createAsyncThunk<GetAdminDetailsRes, LoginBody>(
  'adminLoginDetail/fetchAdminLoginDetails',
  async (access: LoginBody) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${access.access}`,
    }
    return await setupInterceptorsTo(axios)
      .get(url.baseUrl + '/adminapp/api/adminActions/adminLoginDetails', {
        headers,
      })
      .then((response) => response.data)
  },
)

const adminLoginDetailsSlice = createSlice({
  name: 'adminLoginDetail',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAdminLoginDetails.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      fetchAdminLoginDetails.fulfilled,
      (state, action: PayloadAction<GetAdminDetailsRes>) => {
        state.loading = false
        state.adminLoginDetailsRes = action.payload
        state.error = ''
        localStorage.setItem('firstName', action.payload.user.first_name)
        localStorage.setItem('lastName', action.payload.user.last_name)
        localStorage.setItem('email', action.payload.user.email)

      },
    )
    builder.addCase(fetchAdminLoginDetails.rejected, (state, action) => {
      state.loading = false
      state.adminLoginDetailsRes = {} as GetAdminDetailsRes
      state.error = action.error.message || 'Something went wrong'
    })
  },
})

export default adminLoginDetailsSlice.reducer
