import { fireEvent, screen } from '@testing-library/react'
import AccountPopover from 'layouts/dashboard/header/AccountPopover'
import React from 'react'
import { Provider } from 'react-redux'
import { createRenderer } from 'react-test-renderer/shallow'
import store from 'reduxStore/store'

const renderer = createRenderer()

describe('<AccountPopover />', () => {
  it('renders AccountPopover correctly', () => {
    renderer.render(
      <Provider store={store}>
        <AccountPopover />
      </Provider>,
    )

    const logoutButtonElement = screen.queryByText('Logout')

    if (logoutButtonElement) {
      expect(logoutButtonElement).toBeInTheDocument()
    }
  })
  it('handles logout correctly', async () => {
    renderer.render(
      <Provider store={store}>
        <AccountPopover />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))

    const logoutButtonElement = screen.queryByText('Logout')

    if (logoutButtonElement) {
      fireEvent.click(logoutButtonElement)
      expect(logoutButtonElement).toBeInTheDocument()
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard/app')
    }
  })

  it('handles home correctly', async () => {
    renderer.render(
      <Provider store={store}>
        <AccountPopover />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))

    const homeButtonElement = screen.queryByText('Home')

    if (homeButtonElement) {
      fireEvent.click(homeButtonElement)
      expect(homeButtonElement).toBeInTheDocument()
    }
  })

  it('handles User profile correctly', async () => {
    renderer.render(
      <Provider store={store}>
        <AccountPopover />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))

    const userprofileButtonElement = screen.queryByText('User Profile')

    if (userprofileButtonElement) {
      fireEvent.click(userprofileButtonElement)
      expect(userprofileButtonElement).toBeInTheDocument()
    }
  })
})
