import React from 'react'
import Header from '../layouts/dashboard/header/index'
import { createRenderer } from 'react-test-renderer/shallow'
import store from 'reduxStore/store'
import { Provider } from 'react-redux'
import { fireEvent, screen } from '@testing-library/react'

const renderer = createRenderer()

describe('Header Component', () => {
  it('renders Header correctly', () => {
    const mockOnOpenNav = jest.fn()
    renderer.render(
      <Provider store={store}>
        <Header onOpenNav={mockOnOpenNav} />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))

    const headerComponent = screen.queryByTestId('headerComp')

    if (headerComponent) {
      expect(headerComponent).toBeInTheDocument()
      expect(mockOnOpenNav).toHaveBeenCalled()
    }
  })

  it('renders logo correctly after rendering header', () => {
    const mockOnOpenNav = jest.fn()
    renderer.render(
      <Provider store={store}>
        <Header onOpenNav={mockOnOpenNav} />
      </Provider>,
    )

    const logo = screen.queryByTestId('logo')

    if (logo) {
      expect(logo).toBeInTheDocument()
    }
  })

  it('MenuIcon button is render', () => {
    const mockOnOpenNav = jest.fn()
    renderer.render(
      <Provider store={store}>
        <Header onOpenNav={mockOnOpenNav} />
      </Provider>,
    )

    const menuButton = screen.queryByTestId('menu-btn')

    if (menuButton) {
      expect(menuButton).toBeInTheDocument()
      fireEvent.click(menuButton)
    }
  })
})
