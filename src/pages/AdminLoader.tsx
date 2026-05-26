import React from 'react'
import LinearProgress from '@mui/material/LinearProgress'
import { Box } from '@mui/material'

export default function AdminLoader() {
  const [progress, setProgress] = React.useState(0)
  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          return 0
        }
        const diff = Math.random() * 10
        return Math.min(oldProgress + diff, 100)
      })
    }, 500)

    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <Box style={{ paddingTop: '7px' }}>
      <LinearProgress
        variant='determinate'
        value={progress}
        sx={{
          backgroundColor: '#00DDFF',
          '& .MuiLinearProgress-bar': {
            backgroundColor: '#FFFFFF',
          },
        }}
      />
    </Box>
  )
}
