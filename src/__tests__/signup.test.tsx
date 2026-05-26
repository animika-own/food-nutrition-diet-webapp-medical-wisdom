/* eslint-disable no-empty-pattern */
import React from 'react'
import '@testing-library/jest-dom'
import { fireEvent, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import store from '../reduxStore/store'
import { createRenderer } from 'react-test-renderer/shallow'
import SignUp from '../pages/AdminOnBoarding/component/SignUp/index'

const renderer = createRenderer()

describe('<SignUp />', () => {
  it('Signup button is clickable', () => {
    renderer.render(
      <Provider store={store}>
        <SignUp />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))
    const buttonElement = screen.queryByTestId('signup-button')

    if (buttonElement) {
      fireEvent.click(buttonElement)
      expect(mockNavigate).toHaveBeenCalledWith('/signup')
    }
  })

  it('renders SignUp component and handles signup', async () => {
    renderer.render(
      <Provider store={store}>
        <SignUp />
      </Provider>,
    )
    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))
    const buttonElement = screen.queryByTestId('signup-button')
    const otp = screen.queryByTestId('otp-field')
    const firstName = screen.queryByTestId('fName-field')
    const lastName = screen.queryByTestId('lName-field')
    const password = screen.queryByTestId('password-field')
    if (otp) {
      fireEvent.change(otp, { target: { value: '1234' } })
    }
    if (firstName) {
      fireEvent.change(firstName, { target: { value: 'Animika' } })
    }
    if (lastName) {
        fireEvent.change(lastName, { target: { value: 'Das' } })
      }
    if (password) {
      fireEvent.change(password, { target: { value: 'A!ms2health2021' } })
    }

    if (buttonElement) {
      fireEvent.click(buttonElement)
      expect(mockNavigate).toHaveBeenCalledWith('otp-field','fName-field','lName-field', 'password-field')
    }
  })
})
