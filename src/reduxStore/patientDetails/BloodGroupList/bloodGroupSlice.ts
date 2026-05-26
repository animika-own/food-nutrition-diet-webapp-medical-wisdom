import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { AddBloodGroupById, GetBloodGroupListRes } from './bloodGroupModel'

type InitialState = {
  loading: boolean
  response: GetBloodGroupListRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetBloodGroupListRes,
  error: '',
}

export const addBloodGroupById = createAsyncThunk<
  GetBloodGroupListRes,
  AddBloodGroupById
>(
  'patientId/addBloodGroupById',
  async (payload: AddBloodGroupById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .get(url.baseUrl + '/patientapp/api/patient/patient_bloodgroup_list', { headers })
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

const addBloodgroupReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(addBloodGroupById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      addBloodGroupById.fulfilled,
      (state, action: PayloadAction<GetBloodGroupListRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(addBloodGroupById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetBloodGroupListRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default addBloodgroupReqSlice.reducer
