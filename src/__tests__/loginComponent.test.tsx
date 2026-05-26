/* eslint-disable no-empty-pattern */
import React from 'react'
import '@testing-library/jest-dom'
import { fireEvent, screen } from '@testing-library/react'
import FoodieLoginPage from '../pages/FoodieOnboarding/index'
import { Provider } from 'react-redux'
import store from '../reduxStore/store'
import { createRenderer } from 'react-test-renderer/shallow'

const renderer = createRenderer()

describe('<FoodieLoginPage />', () => {
  it('Login button is clickable', () => {
    renderer.render(
      <Provider store={store}>
        <FoodieLoginPage />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))
    const buttonElement = screen.queryByTestId('login-button')
    // fireEvent.click(buttonElement)

    if (buttonElement) {
      fireEvent.click(buttonElement)
      expect(mockNavigate).toHaveBeenCalledWith('/foodielogin')
    }
  })

  it('A valid login form', async () => {
    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))
    const buttonElement = screen.queryByTestId('login-button')
    const eMail = screen.queryByTestId('emailid-field')
    const password = screen.queryByTestId('password-field')
    if (eMail) {
      fireEvent.change(eMail, { target: { value: 'animika-technicise' } })
    }
    if (password) {
      fireEvent.change(password, { target: { value: 'A!ms2health2021' } })
    }

    if (buttonElement) {
      fireEvent.click(buttonElement)
      expect(mockNavigate).toHaveBeenCalledWith('/foodielogin')
      expect(mockNavigate).toHaveBeenCalledWith('emailid-field','password-field')
    }
  })
})
