import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import React from 'react'
import DashboardLayout from './layouts/dashboard/DashboardLayout'

// ----------------------------------------------------------------------

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <DashboardLayout />
      </BrowserRouter>
    </HelmetProvider>
  )
}
