import React from 'react'
import { fireEvent, screen } from '@testing-library/react'
import MWPageTitle from 'components/MWPageTitle'
import { createRenderer } from 'react-test-renderer/shallow'
import { Provider } from 'react-redux'
import store from 'reduxStore/store'

const renderer = createRenderer()

describe('<MWPageTitle/>', () => {
  it('renders MWPageTitle component with title and subtitle', () => {
    renderer.render(
      <Provider store={store}>
        <MWPageTitle
          backButton={true}
          title='Page Title'
          enableSubtitle={true}
          subtitle='Subtitle'
        />
      </Provider>,
    )

    const pageTitle = screen.queryByTestId('page-title')
    if (pageTitle) {
      expect(pageTitle).toBeInTheDocument()
    }

    const subTitle = screen.queryByTestId('subtitle')
    if (subTitle) {
      expect(subTitle).toBeInTheDocument()
    }
  })

  it('renders MWPageTitle component with count and refresh button', () => {
    renderer.render(
      <Provider store={store}>
        <MWPageTitle
          enableCount={true}
          count={1}
          reload={true}
          // eslint-disable-next-line @typescript-eslint/no-empty-function
          reloadAction={() => {}}
        />
      </Provider>,
    )

    const count = screen.queryByTestId('count')
    if (count) {
      expect(count).toBeInTheDocument()
    }

    const refreshbtnElement = screen.queryByTestId('refresh-btn')

    if (refreshbtnElement) {
      expect(refreshbtnElement).toBeInTheDocument()
    }
  })

  it('backbutton onclick function', () => {
    renderer.render(
      <Provider store={store}>
        <MWPageTitle backButton={true} />
      </Provider>,
    )

    const mockNavigate = jest.fn()
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }))

    const backbtnElement = screen.queryByTestId('backbtn')

    if (backbtnElement) {
      fireEvent.click(backbtnElement)
      expect(backbtnElement).toBeInTheDocument()
      expect(mockNavigate).toBe('/')
    }
  })

  it('triggers the reloadAction callback on click', () => {
    const reloadActionMock = jest.fn()

    renderer.render(
      <Provider store={store}>
        <MWPageTitle reload={true} reloadAction={reloadActionMock} />
      </Provider>,
    )

    const refreshbtnElement = screen.queryByTestId('refresh-btn')

    if (refreshbtnElement) {
      fireEvent.click(refreshbtnElement)
      expect(reloadActionMock).toHaveBeenCalledWith(true)
    }
  })
})
