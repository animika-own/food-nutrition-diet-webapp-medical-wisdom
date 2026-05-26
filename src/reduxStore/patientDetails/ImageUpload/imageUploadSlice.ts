import axios from 'axios'
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { setupInterceptorsTo } from '../../../reduxStore/Authentication/Interceptors'
import url from '../../../APIConfig'
import { ImageUploadById, ImageUploadResponse } from './imageUploadModel'

type InitialState = {
  loading: boolean
  response: ImageUploadResponse
  error: string
  progress: number
}
const initialState: InitialState = {
  loading: false,
  response: {} as ImageUploadResponse,
  error: '',
  progress: 0
}

export const imageUploadById = createAsyncThunk<
  ImageUploadResponse,
  ImageUploadById
>(
  'patientId/imageUploadById',
  async (payload: ImageUploadById, { rejectWithValue }) => {
    const headers = {
      Accept: 'application/json',
      'Content-type': 'application/json',
      Authorization: `Bearer ${payload.access}`,
    }
    return await setupInterceptorsTo(axios)
      .post(url.baseUrl + '/storageapp/api/upload-image/', payload.body, { headers })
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

const imageUploadReqSlice = createSlice({
  name: 'patientId',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(imageUploadById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(
      imageUploadById.fulfilled,
      (state, action: PayloadAction<ImageUploadResponse>) => {
        state.loading = false
        state.response = action.payload
        state.error = ''
      },
    )
    builder.addCase(imageUploadById.rejected, (state) => {
      state.loading = false
      state.response = {} as ImageUploadResponse
      state.error = 'Something went wrong'
      console.log('state.error', state.error)
    })
  },
})

export default imageUploadReqSlice.reducer
