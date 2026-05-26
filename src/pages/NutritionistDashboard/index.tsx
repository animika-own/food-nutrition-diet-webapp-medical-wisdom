/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react'
import { useEffect, useState } from 'react'
import Pagination from '@mui/material/Pagination'
import Typography from '@mui/material/Typography'
import VisibilityIcon from '@mui/icons-material/Visibility'
import Box from '@mui/material/Box'
import { useSelector } from 'react-redux'
import { RootState } from '../../reduxStore/store'
import { useNavigate, useParams } from 'react-router-dom'
import { addPatientListById } from '../../reduxStore/PatientList/patientListSlice'
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid'
import { AddPatientListById, PatientList } from '../../reduxStore/PatientList/patientListModel'
import { Button, Card, CardContent, CardHeader, Container, Grid, Stack } from '@mui/material'
import MWPageTitle from '../../components/MWPageTitle'
import MWExceptionList from '../../components/MWExceptionList'
import { useAppDispatch } from '../../reduxStore/hooks'
import AddPatientMealDialog from './patientMeal'

export default function PatientTeam() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const handleChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
    dispatch(addPatientListById({ pageNo: value } as AddPatientListById))
  }

  // get Patient Team List api store value
  const patientTeamList = useSelector((state: RootState) => state.allPatientListValue)
  const patientTeamListValue = patientTeamList?.response?.adminPatientTeamList?.patientList
  const patientTeamPageCount = useSelector(
    (state: RootState) => state.allPatientListValue.response.patientCurrentPageCount,
  )

  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'View',
      width: 100,
      align: 'left',
      flex: 1,
      renderCell: () => (
        <Button
          startIcon={<VisibilityIcon />}
          onClick={() => {
            navigate('/patientdetails')
          }}
          variant='outlined'
        >
          View
        </Button>
      ),
    },
    {
      field: 'patientId',
      headerName: 'User ID',
      width: 150,
      align: 'left',
      flex: 1,
    },
    {
      field: 'firstname',
      headerName: 'First name',
      editable: true,
      width: 200,
      align: 'left',
      flex: 1,
    },
    {
      field: 'lastname',
      headerName: 'Last name',
      editable: true,
      width: 200,
      align: 'left',
      flex: 1,
    },
    {
      field: 'email',
      headerName: 'Email',
      type: 'string',
      editable: true,
      width: 200,
      align: 'left',
      flex: 1,
    },
    {
      field: 'username',
      headerName: 'Phone Number',
      editable: true,
      width: 100,
      align: 'left',
      flex: 1,
    },
  ]

  const [dataGridArray, setDataGridArray] = useState([] as any[])
  useEffect(() => {
    if (patientTeamListValue !== undefined) {
      const dataPointArr = patientTeamListValue.map((element: PatientList) => ({
        id: element.profileId,
        firstname: element.firstname,
        lastname: element.lastname,
        email: element.email,
        patientId: element.profileId,
        username: element.phone,
      }))
      setDataGridArray(dataPointArr)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientTeamList])
  // Ask Question success toast
  const [successAddPatientTeamToastActive, setSuccessAddPatientTeamToastActive] = useState(false)
  console.log(successAddPatientTeamToastActive)

  const toggleSuccessAddPatientTeamToastActive = () => {
    setSuccessAddPatientTeamToastActive(
      (successAddPatientTeamToastActive) => !successAddPatientTeamToastActive,
    )
    dispatch(addPatientListById({ pageNo: page } as AddPatientListById))
  }
  console.log(toggleSuccessAddPatientTeamToastActive)

  // Ask Question error toast
  const [errorAddPatientTeamToastActive, setErrorAddPatientTeamToastActive] = useState(false)
  console.log(errorAddPatientTeamToastActive)
  const toggleErrorAddPatientTeamToastActive = () => {
    setErrorAddPatientTeamToastActive(
      (errorAddPatientTeamToastActive) => !errorAddPatientTeamToastActive,
    )
    dispatch(addPatientListById({ pageNo: page } as AddPatientListById))
  }
  console.log(toggleErrorAddPatientTeamToastActive)

  const { patientDetailsID } = useParams() as {
    patientDetailsID: string
  }
  const [patientTeamEmailPhone] = useState('')

  function gotoAddPatient() {
    localStorage.setItem('PatientID', String(patientDetailsID))
    localStorage.setItem('PatientTeamID', String(patientTeamEmailPhone))
    navigate('/patientdetails')
  }

  const [showAddPatientTeamDialog, setShowAddPatientTeamDialog] = React.useState(false)
  function gotoAddMeal() {
    setShowAddPatientTeamDialog(true)
  }
  const updateAddPatientTeamDialogValFromChild = (passedVal: boolean) => {
    setShowAddPatientTeamDialog(passedVal)
  }

  const patientTeamTable = (
    <div>
      <Card>
        <CardHeader
          title={
            <Grid container direction='row' justifyContent='flex-end' alignItems='flex-end'>
              <Typography>Page: {page}</Typography>
              <Pagination
                color='primary'
                count={Number(patientTeamPageCount)}
                page={page}
                onChange={handleChange}
              />
            </Grid>
          }
        />
        <CardContent>
          {patientTeamListValue && patientTeamListValue.length ? (
            <DataGrid
              rows={dataGridArray}
              columns={columns}
              disableSelectionOnClick
              hideFooter
              hideFooterPagination
              experimentalFeatures={{ newEditingApi: true }}
              autoHeight
              components={{ Toolbar: GridToolbar }}
              componentsProps={{
                toolbar: {
                  csvOptions: { disableToolbarButton: true },
                  printOptions: { disableToolbarButton: true },
                  showQuickFilter: true,
                  quickFilterProps: { debounceMs: 250 },
                },
              }}
              disableColumnFilter
              disableColumnSelector
              disableDensitySelector
            />
          ) : (
            <MWExceptionList />
          )}
        </CardContent>
      </Card>
    </div>
  )

  return (
    <Box>
      <Container maxWidth='xl'>
        <Stack
          direction='column'
          justifyContent='flex-start'
          alignItems='stretch'
          spacing={2}
          py={2}
        >
          <Grid container direction='row' justifyContent='space-between' alignItems='flex-start'>
            <Grid item>
              <MWPageTitle
                title='Patient Food Habit List'
                enableCount={true}
                // count={listCount}
              />
            </Grid>
            <Grid item>
              <Button
                onClick={() => gotoAddPatient()}
                sx={{
                  textTransform: 'none',
                  color: 'green',
                }}
              >
                Add Patient
              </Button>
              <Button
                onClick={gotoAddMeal}
                sx={{
                  textTransform: 'none',
                  color: 'green',
                }}
              >
                Add Meal
              </Button>
            </Grid>
          </Grid>
          {patientTeamTable}
          {showAddPatientTeamDialog ? (
            <AddPatientMealDialog
              addPatientTeamDialogEnable={showAddPatientTeamDialog}
              addPatientTeamDialogUpdateState={updateAddPatientTeamDialogValFromChild}
            />
          ) : null}
        </Stack>
      </Container>
    </Box>
  )
}
