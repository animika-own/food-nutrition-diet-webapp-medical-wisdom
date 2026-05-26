// component

import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import React from 'react'
import DashboardIcon from '@mui/icons-material/Dashboard'
import { NavDrawer } from './Model'
import PersonAddIcon from '@mui/icons-material/PersonAdd'

// ----------------------------------------------------------------------


const navConfig = [
  {
    title: 'Dashboard',
    path: '/dashboard/app',
    icon: <DashboardIcon />,
  },
  {
    title: 'Admin',
    path: '/bmrcalculator',
    icon: <SupervisorAccountIcon />,
  },
  {
    title: 'Nutritionist',
    path: '/patientlist',
    icon: <PersonAddIcon />,
  },


  {
    title: 'User Profile',
    path: '/userprofile',
    icon: <AccountCircleIcon />,
  },
] as NavDrawer[]

export default navConfig
