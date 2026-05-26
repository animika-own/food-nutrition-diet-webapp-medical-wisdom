import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { PatientRelationshipListById, GetRelationshipListRes } from './relationshipStatusModel'

type InitialState = {
  loading: boolean
  response: GetRelationshipListRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetRelationshipListRes,
  error: '',
}

export const patientRelationshipListById = createAsyncThunk<
  GetRelationshipListRes,
  PatientRelationshipListById
>(
  'patientId/patientRelationshipListById',
  async (payload: PatientRelationshipListById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .get(url.baseUrl + '/patientapp/api/patient/patient_relationship_list',  { headers })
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

const addRelationshipReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(patientRelationshipListById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      patientRelationshipListById.fulfilled,
      (state, action: PayloadAction<GetRelationshipListRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(patientRelationshipListById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetRelationshipListRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default addRelationshipReqSlice.reducer
