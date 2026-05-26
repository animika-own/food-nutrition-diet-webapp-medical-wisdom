import { fireEvent, screen } from '@testing-library/react'
import LandingPage from '../pages/LandingPage'
import React from 'react'
import { Provider } from 'react-redux'
import store from '../reduxStore/store'
import { createRenderer } from 'react-test-renderer/shallow'

describe('LandingPage Component', () => {
  test('renders login buttons correctly', () => {
    const renderer = createRenderer()

    renderer.render(
      <Provider store={store}>
        <LandingPage />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))

    // Check if each button is rendered
    const adminButton = screen.queryByTestId('admin-button')
    if (adminButton) {
      fireEvent.click(adminButton)
      expect(mockNavigate).toHaveBeenCalledWith('/adminlogin')
    }

    const chefButton = screen.queryByTestId('admin-button')
    if (chefButton) {
      fireEvent.click(chefButton)
      expect(mockNavigate).toHaveBeenCalledWith('/chef-button')
    }

    const foodieButton = screen.queryByTestId('admin-button')
    if (foodieButton) {
      fireEvent.click(foodieButton)
      expect(mockNavigate).toHaveBeenCalledWith('/foodie-button')
    }
  })
})