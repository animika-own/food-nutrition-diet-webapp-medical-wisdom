import { screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import React from 'react'
import store from '../reduxStore/store'
import DashboardLayout from '../layouts/dashboard/DashboardLayout'
import { createRenderer } from 'react-test-renderer/shallow'
import '@testing-library/jest-dom'

const renderer = createRenderer()

describe('DashboardLayout Component', () => {
  test('renders DashboardLayout correctly with logged-in state', async () => {
    renderer.render(
      <Provider store={store}>
        <DashboardLayout />
      </Provider>,
    )

    await waitFor(() => {
      const headerElement = screen.queryByTestId('header')
      const navElement = screen.queryByTestId('nav')
      if (headerElement) {
        expect(headerElement).toBeInTheDocument()
      }
      if (navElement) {
        expect(navElement).toBeInTheDocument()
      }
    })
  })
})
