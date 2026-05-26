import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../Authentication/Interceptors'
import url from '../../../APIConfig'
import { LanguageListBody, GetLanguageListRes } from './languageListModel'

type InitialState = {
  loading: boolean
  response: GetLanguageListRes
  error: string
}
const initialState: InitialState = {
  loading: false,
  response: {} as GetLanguageListRes,
  error: '',
}

export const languageListById = createAsyncThunk<
  GetLanguageListRes,
  LanguageListBody
>(
  'patientId/languageListById',
  async (payload: LanguageListBody, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .get(url.baseUrl + '/doctorapp/api/onboarding/language_list_dropdown', { headers })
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

const languageListReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(languageListById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      languageListById.fulfilled,
      (state, action: PayloadAction<GetLanguageListRes>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(languageListById.rejected, (state) => {
      state.loading = false
      state.response = {} as GetLanguageListRes
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default languageListReqSlice.reducer
