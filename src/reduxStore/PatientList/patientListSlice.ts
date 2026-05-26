/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../Authentication/Interceptors'
import url from '../../APIConfig'
import { AddPatientListById, GetPatientListRes } from './patientListModel'

type InitialState = {
  loading: boolean
  response: GetPatientListRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetPatientListRes,
  error: '',
}

export const addPatientListById =  createAsyncThunk<GetPatientListRes, AddPatientListById> (
  'patientId/addPatientListById', 
  async (pageNo, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: 'Bearer',
    }
    return await setupInterceptorsTo(axios)
      .get(
        url.baseUrl +
          `/adminapp/api/patientTeam/patient_team_list_all?page=${Number(pageNo)}&size=50`,
        { headers },
      )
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

const addPatientListReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(addPatientListById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      addPatientListById.fulfilled,
      (state, action: PayloadAction<GetPatientListRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(addPatientListById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetPatientListRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default addPatientListReqSlice.reducer
