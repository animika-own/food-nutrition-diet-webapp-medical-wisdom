import React from 'react'
import FoodieLoginPage from './pages/FoodieOnboarding/index'
import DashboardAppPage from './pages/DashboardAppPage'
import UserProfile from './pages/UserProfile'
import { useRoutes } from 'react-router-dom'
import BMRCalculator from './pages/AdminDashboard/BMRCalculator'
import PatientList from './pages/NutritionistDashboard'
import { PrivateRoutes } from './Authentication/PrivateRoutes'
import NotFound from './pages/NotFound'
import PatientDetails from './pages/NutritionistDashboard/PatientDetails'
import PatientInformation from './pages/NutritionistDashboard/patientInformation'
import AddPatientMeal from './pages/NutritionistDashboard/patientMeal'
import Index from './pages/AdminOnBoarding/component/SignUp/index'
import LandingPage from './pages/LandingPage'
import AdminLoginPage from './pages/AdminOnBoarding'
import ChefLoginPage from './pages/ChefOnboarding'
import FoodieDashboardPage from 'pages/FoodieDashboard'

export default function Router() {
  const token = localStorage.getItem('access')
  const routes = useRoutes([
    {
      path: '/',
      element: token ? <PrivateRoutes component={FoodieLoginPage} /> : <LandingPage />,
    },
    {
      path: '/landingpage',
      element: token ? <PrivateRoutes component={FoodieLoginPage} /> : <LandingPage />,
    },
    {
      path: '/foodielogin',
      element: token ? <PrivateRoutes component={FoodieDashboardPage} /> : <FoodieLoginPage />,
    },
    {
      path: '/foodiedashboard',
      element: <PrivateRoutes component={FoodieDashboardPage} />,
    },
    {
      path: '/adminlogin',
      element: token ? <PrivateRoutes component={DashboardAppPage} /> : <AdminLoginPage />,
    },
    {
      path: '/cheflogin',
      element: token ? <PrivateRoutes component={DashboardAppPage} /> : <ChefLoginPage />,
    },
    {
      path: '/dashboard/app',
      element: <PrivateRoutes component={DashboardAppPage} />,
    },
    {
      path: '/bmrcalculator',
      element: <PrivateRoutes component={BMRCalculator} />,
    },
    {
      path: '/patientlist',
      element: <PrivateRoutes component={PatientList} />,
    },
    {
      path: '/patientdetails',
      element: <PrivateRoutes component={PatientDetails} />,
    },
    {
      path: '/patientinformation',
      element: <PrivateRoutes component={PatientInformation} />,
    },
    {
      path: 'addpatientmeal',
      element: <PrivateRoutes component={AddPatientMeal} />,
    },

    {
      path: 'userprofile',
      element: <PrivateRoutes component={UserProfile} />,
    },
    {
      path: 'signup',
      element: <Index />,
    },
    {
      path: '*',
      element: <NotFound />,
    },
  ])
  return routes
}
