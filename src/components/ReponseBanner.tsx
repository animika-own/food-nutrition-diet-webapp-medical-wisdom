import { Alert, Box, Collapse } from '@mui/material'
import React from 'react'

type Props = {
  bannerState?: boolean
  responseStatus?: number
  responseMsg?: string
  responseErrorMsg: string
}

export default function ResponseBanner({
  bannerState,
  responseStatus,
  responseMsg,
  responseErrorMsg,
}: Props) {
  const [status, setStatus] = React.useState<number | null>(null)
  const [message, setMessage] = React.useState<string | null>(null)
  const [errormessage, setErrorMessage] = React.useState<string | null>(null)
  const [openAlert, setOpenBanner] = React.useState(false)
  const closeAlert = () => {
    setOpenBanner(false)
  }

  React.useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    setOpenBanner(bannerState!)
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    setStatus(responseStatus!)
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    setMessage(responseMsg!)
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    setErrorMessage(responseErrorMsg!)
  }, [bannerState, responseStatus, responseMsg, responseErrorMsg])

  return (
    <Box>
      {status === 1 ? (
        <Collapse in={openAlert}>
          <Alert severity='success' onClose={closeAlert}>
            <Box sx={{ mx: 'auto', width: 200 }}>{message}</Box>
          </Alert>
        </Collapse>
      ) : (
        <Collapse in={openAlert}>
          <Alert severity='error' onClose={closeAlert}>
            <Box sx={{ mx: 'auto', width: 200 }}>{errormessage}</Box>
          </Alert>
        </Collapse>
      )}
    </Box>
  )
}
