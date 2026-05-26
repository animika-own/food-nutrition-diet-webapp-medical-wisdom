import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { GetGenderListById, GetGenderListRes } from './genderListModel'

type InitialState = {
  loading: boolean
  response: GetGenderListRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetGenderListRes,
  error: '',
}

export const getGenderListById = createAsyncThunk<
  GetGenderListRes,
  GetGenderListById
>(
  'patientId/getGenderListById',
  async (payload: GetGenderListById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .get(url.baseUrl + '/indivoapp/api/gender/dropdown_list',  { headers })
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

const genderListReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getGenderListById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      getGenderListById.fulfilled,
      (state, action: PayloadAction<GetGenderListRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(getGenderListById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetGenderListRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default genderListReqSlice.reducer
