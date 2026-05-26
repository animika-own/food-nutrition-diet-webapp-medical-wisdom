/* eslint-disable camelcase */
import { SignupResponse } from 'reduxStore/signup/Model'

const loadingValue = false
const loadingVal = {
  loading: loadingValue,
  response: {} as SignupResponse,
  error: '',
}
describe('SignupLoadingActions', () => {
  it('should create an signup loading action', () => {
    const expectedAction = {
      loading: loadingValue,
      response: {} as SignupResponse,
      error: '',
    }
    expect(loadingVal).toEqual(expectedAction)
  })
})

const signupResponse = {
  message: 'Successfully signed up',
  status: 1,
  access: '4515dc1eb5a6a3143aa836af5ef1e5bc68b3496b',
  user: {
    id: 27,
    username: 'animika@technicise.in',
    first_name: 'Animika',
    last_name: 'Das',
    email: 'animika@technicise.in',
  },
}
const signupRes = {
  loading: loadingValue,
  response: signupResponse as SignupResponse,
  error: '',
}
test('should create an signup success action', () => {
  const expectedAction = {
    loading: loadingValue,
    response: signupResponse as SignupResponse,
    error: '',
  }
  expect(signupRes).toEqual(expectedAction)
})

const errorMsg = 'Something went wrong'
const signupError = {
  loading: loadingValue,
  response: {} as SignupResponse,
  error: errorMsg,
}
test('should create an signup error action', () => {
  const expectedAction = {
    loading: loadingValue,
    response: {} as SignupResponse,
    error: errorMsg,
  }
  expect(signupError).toEqual(expectedAction)
})
