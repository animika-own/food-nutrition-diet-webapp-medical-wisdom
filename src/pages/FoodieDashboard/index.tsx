import * as React from 'react'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Checkbox from '@mui/material/Checkbox'
import {
  Card,
  CardContent,
  Container,
  FormControlLabel,
  FormGroup,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { Helmet } from 'react-helmet-async'
import MWPageTitle from 'components/MWPageTitle'

export default function CheckboxList() {
  const fName = localStorage.getItem('firstName')
  return (
    <>
      <Helmet>
        <title> Dashboard | foodWISDOM</title>
      </Helmet>

      <Container maxWidth='xl'>
        <Stack
          direction='column'
          justifyContent='space-between'
          alignItems='flex-start'
          spacing={4}
          style={{ marginTop: '10px' }}
        >
          <MWPageTitle title={`Good Morning ${fName},`} />

          <Card>
            <CardContent>
              <Typography variant='h5' sx={{ marginBottom: '5px' }}>
                Check-in
              </Typography>
              <FormGroup>
                <Grid container direction='row' justifyContent='space-evenly' alignItems='center'>
                  <Grid item>
                    <FormControlLabel control={<Checkbox />} label='Daily Meal opt-in' />
                  </Grid>
                  <Grid item>
                    <FormControlLabel control={<Checkbox />} label='Daily Meal opt-out' />
                  </Grid>
                </Grid>
              </FormGroup>
            </CardContent>
          </Card>
          <Typography variant='h5' sx={{ marginBottom: '5px' }}>
            Choose your meal
          </Typography>
          <Stack direction='row' justifyContent='space-evenly' alignItems='center' spacing={2}>
            <Grid container direction='row' justifyContent='space-evenly' alignItems='center'>
              <List
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  minWidth: 200,
                  bgcolor: 'background.paper',
                }}
              >
                <Grid item>
                  <Card>
                    <CardContent>
                      <ListItem
                        secondaryAction={
                          <ListItemIcon>
                            <Checkbox edge='start' tabIndex={-1} disableRipple />
                          </ListItemIcon>
                        }
                        disablePadding
                      >
                        <ListItemButton role={undefined} dense>
                          <ListItemText primary={'Breakfast'} />
                        </ListItemButton>
                      </ListItem>
                    </CardContent>
                  </Card>
                </Grid>
              </List>
              <List
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  minWidth: 200,
                  bgcolor: 'background.paper',
                }}
              >
                <Grid item>
                  <Card>
                    <CardContent>
                      <ListItem
                        secondaryAction={
                          <ListItemIcon>
                            <Checkbox edge='start' tabIndex={-1} disableRipple />
                          </ListItemIcon>
                        }
                        disablePadding
                      >
                        <ListItemButton role={undefined} dense>
                          <ListItemText primary={'Lunch'} />
                        </ListItemButton>
                      </ListItem>
                    </CardContent>
                  </Card>
                </Grid>
              </List>
            </Grid>
            <Grid container direction='row' justifyContent='space-evenly' alignItems='center'>
              <List
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  minWidth: 200,
                  bgcolor: 'background.paper',
                }}
              >
                <Grid item>
                  <Card>
                    <CardContent>
                      <ListItem
                        secondaryAction={
                          <ListItemIcon>
                            <Checkbox edge='start' tabIndex={-1} disableRipple />
                          </ListItemIcon>
                        }
                        disablePadding
                      >
                        <ListItemButton role={undefined} dense>
                          <ListItemText primary={'Snacks'} />
                        </ListItemButton>
                      </ListItem>
                    </CardContent>
                  </Card>
                </Grid>
              </List>
              <List
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  minWidth: 200,
                  bgcolor: 'background.paper',
                }}
              >
                <Grid item>
                  <Card>
                    <CardContent>
                      <ListItem
                        secondaryAction={
                          <ListItemIcon>
                            <Checkbox edge='start' tabIndex={-1} disableRipple />
                          </ListItemIcon>
                        }
                        disablePadding
                      >
                        <ListItemButton role={undefined} dense>
                          <ListItemText primary={'Dinner'} />
                        </ListItemButton>
                      </ListItem>
                    </CardContent>
                  </Card>
                </Grid>
              </List>
            </Grid>
          </Stack>
        </Stack>
      </Container>
    </>
  )
}
