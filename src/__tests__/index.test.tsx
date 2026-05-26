import * as React from 'react'
import { createRenderer } from 'react-test-renderer/shallow'
import App from '../App'
import store from '../reduxStore/store'
import { Provider } from 'react-redux'
const renderer = createRenderer()

describe('<App />', () => {
  it('should render and match the snapshot', () => {
    renderer.render(
      <Provider store={store}>
        <App />
      </Provider>,
    )
    const renderedOutput = renderer.getRenderOutput()
    expect(renderedOutput).toMatchSnapshot()
  })
})
