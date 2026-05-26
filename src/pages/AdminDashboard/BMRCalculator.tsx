import { Button, Card, CardContent, Typography } from '@mui/material'
import React, { useState } from 'react'

export default function BMRCalculator() {
  const [weight, setWeight] = useState<string>('')
  const [height, setHeight] = useState<string>('')
  const [gender, setGender] = useState<string>('')
  const [age, setAge] = useState<string>('')

  const [bmr, setBmr] = useState<string>('')

  const getBMR = () => {
    if (weight == '' || height == '' || age == '') {
      alert('All fields are required!!')
    } else if (gender == '1') {
      const calBMR: number =
        88.362 + 13.397 * Number(weight) + 4.799 * Number(height) - 5.677 * Number(age)
      setBmr(calBMR?.toFixed(2))
    } else if (gender == '2') {
      const calBMR: number =
        447.593 + 9.247 * Number(weight) + 3.098 * Number(height) - 4.33 * Number(age)
      setBmr(calBMR?.toFixed(2))
    }
  }
  const handleGender = (e: { target: { value: React.SetStateAction<string> } }) => {
    setGender(e.target.value)
  }
  const handleAge = (e: { target: { value: React.SetStateAction<string> } }) => {
    setAge(e.target.value)
  }
  const handleHeightFeet = (e: { target: { value: React.SetStateAction<string> } }) => {
    setHeight(e.target.value)
  }

  return (
    <Card sx={{marginTop:'10px'}}>
      <CardContent>
        <Typography variant='h5' sx={{ fontWeight: 'bold' }} > Basal Metabolic Rate (BMR) Calculator</Typography>
        <form>
          <div className='inputwrap' style={{ marginBottom: '20px' }}>
            <label className='label'>Gender: </label>
            <label>
              <input
                type='radio'
                className='genM'
                name='gender'
                value='1'
                checked={gender == '1'}
                onChange={handleGender}
              />
              Male
            </label>

            <label>
              <input
                type='radio'
                className='genF'
                name='gender'
                value='2'
                checked={gender == '2'}
                onChange={handleGender}
              />
              Female
            </label>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label className='label'>Weight (kg): </label>
            <input onChange={(e) => setWeight(e.target.value)} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label className='label'>Height (cm): </label>
            <input type='number' onChange={handleHeightFeet} name='heightF' />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label className='label'>Age (in years): </label>
            <input className='number' name='age' onChange={handleAge} min='0' max='120' />
          </div>
          <Button variant='contained' onClick={getBMR}>
            Calculate BMR
          </Button>
          <p>{bmr && `Your BMR is ${bmr} calories/day`}</p>
        </form>
      </CardContent>
    </Card>
  )
}
