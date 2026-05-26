/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
import React, { useEffect, useState } from 'react'
import {  useSelector } from 'react-redux'
import {
  Box,
  Button,
  LinearProgress,
  LinearProgressProps,
  Typography,
  Grid,
  IconButton,
  Stack,
} from '@mui/material'
import PhotoCamera from '@mui/icons-material/PhotoCamera'
import CloseIcon from '@mui/icons-material/Close'
import IFile from './types/File'
// import { imageUploadById } from 'reduxStore/patientDetails/ImageUpload/imageUploadSlice'
// import { useAppDispatch } from 'reduxStore/hooks'
import { RootState } from '../reduxStore/store'
interface Props {
  criteria: string
  documentType: string
  updatedDataState: any
  visibility?: boolean
  image?: any
  title?: string | any
  imageUrl?: any
  deleteImgAction: any
  previewImageData: any
}
const ImageUpload: React.FC<Props> = ({
  criteria,
  documentType,
  updatedDataState,
  visibility,
  image,
  title,
  imageUrl,
  deleteImgAction,
  previewImageData,
}) => {
  const [currentImage, setCurrentImage] = useState<File>()
  const [previewImage, setPreviewImage] = useState<IFile | undefined>({} as IFile)
  const [message, setMessage] = useState<string>('')
  const [errMessage, setErrMessage] = useState<string>('')
  const [progress, setProgress] = useState<number>(0)
  const [visibilityValue, setVisibilityValue] = useState(false)
  const [deleteImg, setDeleteImg] = useState(true)
  useEffect(() => {
    deleteImgAction(deleteImg)
    if (deleteImg) {
      setPreviewImage({} as IFile)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deleteImg])
  useEffect(() => {
    if (previewImage?.uploaded === '' && previewImage?.image === undefined) {
      // image not selected
      previewImageData(false)
      setErrMessage('')
    } else if (previewImage?.uploaded === '' && previewImage?.image !== '') {
      // image selected
      previewImageData(true)
      setErrMessage('')
    } else if (previewImage?.uploaded === '1' && previewImage?.image !== '') {
      // image upload success
      previewImageData(false)
      setErrMessage('')
    } else if (
      (previewImage?.uploaded === '0' && previewImage?.image === undefined) ||
      'uploaded' in previewImage! === false
    ) {
      // image deleted
      previewImageData(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewImage])

  useEffect(() => {
    if (visibilityValue) {
      setErrMessage('')
    }
  }, [visibilityValue])

  const fileTypes = [
    'image/apng',
    'image/avif',
    'image/gif',
    'image/jpeg',
    'image/png',
    'image/svg+xml',
    'image/webp',
    'application/pdf',
    'video/mp4',
    'video/3gpp',
    'application/vnd.ms-asf',
    'video/x-msvideo',
    'video/x-flv',
    'video/quicktime',
    'video/webm',
    'video/x-ms-asf',
    'audio/mp3',
    'audio/mpeg',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ]

  function formatBytes(bytes: number, decimals = 2) {
    if (!+bytes) return '0 Bytes'

    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB']

    const i = Math.floor(Math.log(bytes) / Math.log(k))

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
  }

  function LinearProgressWithLabel(props: LinearProgressProps & { value: number }) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress variant='determinate' {...props} />
        </Box>
        <Box sx={{ minWidth: 35 }}>
          <Typography variant='body2' color='text.secondary'>{`${Math.round(
            props.value,
          )}%`}</Typography>
        </Box>
      </Box>
    )
  }

  const selectImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files as FileList
    if (fileTypes.includes(selectedFiles?.[0].type)) {
      if (selectedFiles?.[0].size <= 10485760) {
        setCurrentImage(selectedFiles?.[0])
        setMessage('')
        setErrMessage('')
        setProgress(0)
        let selectedFileDetails: IFile = {
          image: URL.createObjectURL(selectedFiles?.[0]),
          name: selectedFiles?.[0].name,
          url: '',
          size: formatBytes(selectedFiles?.[0].size),
          uploaded: '',
        }
        setPreviewImage(selectedFileDetails)
        setDeleteImg(false)
      } else {
        setPreviewImage({} as IFile)
        setDeleteImg(true)
        setErrMessage('File size too large')
      }
    } else {
      setPreviewImage({} as IFile)
      setDeleteImg(true)
      setErrMessage(
        'Invalid File Type ( Supports only: apng, avif, gif, jpg, jpeg, jfif, pjpeg, pjp, png, svg, webp, pdf, xls, mp4, 3gpp, asf, flv, quicktime, webm, mp3, mpeg )',
      )
    }
  }
  const [imageId, setImageId] = useState(0)
  // const dispatch = useAppDispatch()

  const imageUploadRes = useSelector((state: RootState) => state.imageUploadStatus)

  useEffect(() => {
    setImageId(imageUploadRes?.response?.image?.id)
    updatedDataState(imageId)
    updatedDataState(imageUploadRes?.response?.image?.id)
    setPreviewImage((prevState: any) => ({
      ...prevState,
      uploaded: imageUploadRes?.response.status,
    }))
    if (imageUploadRes?.response.message !== undefined) {
      setMessage(imageUploadRes?.response.message)
    }
    if (imageUploadRes?.error !== '') {
      setMessage(imageUploadRes?.error)
    }
    setProgress(imageUploadRes?.progress)
    if (imageUploadRes?.response.status === 'failed') {
      setProgress(0)
      if (!message) {
        setMessage(message)
      }
    }
    if (imageUploadRes?.response?.image?.id !== undefined) {
      setDeleteImg(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageUploadRes])

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    setVisibilityValue(visibility!)
    setPreviewImage((prevState: any) => ({
      ...prevState,
      image: image,
    }))
    if (image !== '') {
      setDeleteImg(false)
    }
  }, [visibility, image])

  const upload = () => {
    if (!currentImage) return
    const formData = new FormData()
    formData.append('document', currentImage)
    formData.append('typeName', documentType)
    // dispatch(imageUploadById(formData))
  }

  return (
    <Box sx={{ flexGrow: 1, overflow: 'hidden', p: 2 }}>
      <Typography variant='h6'>{title !== undefined ? title : null}</Typography>
      <Typography color='primary' variant='caption'>
        {criteria}
      </Typography>
      <Stack
        justifyContent='center'
        alignItems='center'
        sx={{ border: '1px dashed grey', borderRadius: 2, mt: 1 }}
      >
        <IconButton
          disabled={visibilityValue}
          sx={{ p: 2, width: '100%', height: '100%', borderRadius: 0 }}
          aria-label='upload picture'
          component='label'
        >
          <input
            accept='image/*,video/*'
            style={{ display: 'none', background: 'cover' }}
            id='raised-button-file'
            type='file'
            onChange={selectImage}
          />
          <PhotoCamera />
        </IconButton>
      </Stack>
      {(previewImage?.name !== undefined || imageUrl !== undefined) && !deleteImg && (
        <Box
          sx={{
            display: 'flex',
            borderRadius: 2,
            my: 1,
            border: '1px solid lightgray',
          }}
        >
          <Box>
            <img
              src={
                previewImage !== undefined
                  ? previewImage.image !== undefined
                    ? previewImage.image
                    : imageUrl
                  : imageUrl
              }
              srcSet={
                previewImage !== undefined
                  ? previewImage.image !== undefined
                    ? previewImage.image
                    : imageUrl
                  : imageUrl
              }
              alt=''
              loading='lazy'
              style={{
                width: '80px',
                height: 'auto',
                borderRadius: 2,
                padding: 2,
              }}
            />
          </Box>
          <Box sx={{ width: '85%', boxSizing: 'border-box' }}>
            <Grid
              container
              direction='row'
              justifyContent='space-between'
              alignItems='flex-start'
              wrap='wrap-reverse'
            >
              <Grid item xs={12} sm={12} md={11} lg={9} xl={9}>
                <Box component='b' sx={{ wordWrap: 'break-word' }}>
                  {previewImage!.name}
                </Box>
                <Typography variant='subtitle2' color='text.secondary' component='div'>
                  {previewImage!.size}
                </Typography>
                {previewImage?.name !== undefined && (
                  <LinearProgressWithLabel variant='determinate' value={progress} />
                )}
                {message && (
                  <Typography
                    color={previewImage?.uploaded === 'Failed' ? 'error' : 'success'}
                    variant='caption'
                  >
                    {message}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={12} md={1} lg={3} xl={3}>
                <IconButton
                  onClick={() => setDeleteImg(true)}
                  disabled={imageUploadRes?.loading || visibility}
                >
                  <CloseIcon />
                </IconButton>
              </Grid>
            </Grid>
          </Box>
        </Box>
      )}
      {errMessage !== '' ? (
        <Grid container direction='row' justifyContent='center' alignItems='flex-start'>
          <Grid item>
            <Typography color='error' variant='caption'>
              {errMessage}
            </Typography>
          </Grid>
        </Grid>
      ) : null}
      <Grid container justifyContent='flex-end' spacing={2} sx={{ pt: 3 }}>
        <Button
          variant='outlined'
          // disabled={!currentImage || errMessage !== '' || imageUploadRes?.loading}
          onClick={upload}
        >
          Upload
        </Button>
      </Grid>
    </Box>
  )
}

export default ImageUpload
