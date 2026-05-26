import { Box, Button, Card, CardActions, CardContent, Grid, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'

export default function BMICalculator() {
  const [weight, setWeight] = useState<string>('')
  const [height, setHeight] = useState<string>('')
  const [bmi, setBmi] = useState<string>('')

  const getBMI = () => {
    const calBMI: number = Number(weight) / (Number(height) * Number(height))
    setBmi(calBMI?.toFixed(1))
  }

  return (
    <Card sx={{ height: '45vh', width: '60vh' }}>
      <CardContent>
        <Box style={{ marginBottom: '20px' }}>
          <TextField
            label='Weight (kg)'
            sx={{ width: '55vh' }}
            onChange={(e) => setWeight(e.target.value)}
          />
        </Box>
        <Box style={{ marginBottom: '20px' }}>
          <TextField
            label='Height (m)'
            sx={{ width: '55vh' }}
            onChange={(e) => setHeight(e.target.value)}
          />
        </Box>
        <CardActions>
          <Grid container direction='row' justifyContent='flex-end' alignItems='flex-end'>
            <Button variant='contained' onClick={getBMI}>
              Calculate BMI
            </Button>
          </Grid>
        </CardActions>
        <Typography sx={{ marginTop: '15px' }}>{bmi && `Your BMI is ${bmi}`}</Typography>
      </CardContent>
    </Card>
  )
}
