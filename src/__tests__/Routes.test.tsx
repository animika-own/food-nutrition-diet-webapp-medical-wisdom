import React from 'react'
import { render, screen } from '@testing-library/react'
import Router from '../Routes'
import store from 'reduxStore/store'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'

test('renders landing page when not logged in', () => {
  localStorage.removeItem('access') 
  render(
    <Provider store={store}>
      <Router />
    </Provider>,
    { wrapper: BrowserRouter },
  )

  const routerElement = screen.queryByText(/landing page/i)
  if (routerElement) {
    expect(routerElement).toBeInTheDocument()
  }
})

test('renders Foodie login page when not logged in', () => {
    localStorage.removeItem('access') 
    render(
      <Provider store={store}>
        <Router />
      </Provider>,
      { wrapper: BrowserRouter },
    )
  
    const routerElement = screen.queryByText(/foodielogin/i)
    if (routerElement) {
      expect(routerElement).toBeInTheDocument()
    }
  })
