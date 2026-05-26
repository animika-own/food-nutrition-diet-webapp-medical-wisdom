import { Typography } from '@mui/material'
import React from 'react'

type Props = {
  errorMessage?: string
}

export default function ErrorText(errorMessage: Props) {
  const [message, setMessage] = React.useState<string | null>(null)

  React.useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    setMessage(errorMessage!.errorMessage!)
  }, [errorMessage])

  return (
    <Typography variant='caption' display='block' gutterBottom style={{ color: '#d32f2f' }}>
      {message}
    </Typography>
  )
}
