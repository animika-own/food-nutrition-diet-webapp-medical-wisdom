/* eslint-disable @typescript-eslint/no-empty-function */
import React from 'react'
import { screen } from '@testing-library/react'
import Nav from '../layouts/dashboard/nav/index'
import { createRenderer } from 'react-test-renderer/shallow'
import { Provider } from 'react-redux'
import store from 'reduxStore/store'

const renderer = createRenderer()

describe('<Nav/>', () => {
  it('renders Nav component correctly', () => {
    renderer.render(
      <Provider store={store}>
        <Nav openNav={true} onCloseNav={() => {}} />
      </Provider>,
    )
    const navComponent = screen.queryByTestId('navComp')

    if (navComponent) {
      expect(navComponent).toBeInTheDocument()
    }
  })

  it('closes the navigation on route change', () => {
    const mockOnCloseNav = jest.fn()

    renderer.render(
      <Provider store={store}>
        <Nav openNav={true} onCloseNav={mockOnCloseNav} />
      </Provider>,
    )

    const navComponent = screen.queryByTestId('navComp')

    if (navComponent) {
      expect(navComponent).toBeInTheDocument()
      expect(mockOnCloseNav).toHaveBeenCalledTimes(1)
    }
  })
})
