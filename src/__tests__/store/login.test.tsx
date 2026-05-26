/* eslint-disable camelcase */
import { GetAdminDetailsRes } from 'reduxStore/jwtAdminLogIn/adminLoginDetails/adminLoginModel'

const loadingValue = false
const loadingVal = {
  loading: loadingValue,
  adminLoginDetailsRes: {} as GetAdminDetailsRes,
  error: '',
}
describe('LoginLoadingActions', () => {
  it('should create an login loading action', () => {
    const expectedAction = {
      loading: loadingValue,
      adminLoginDetailsRes: {} as GetAdminDetailsRes,
      error: '',
    }
    expect(loadingVal).toEqual(expectedAction)
  })
})

const response = {
  status: 1,
  executiveId: 13,
  access: '4515dc1eb5a6a3143aa836af5ef1e5bc68b3496b',
  user: {
    id: 27,
    username: 'animika@technicise.in',
    first_name: 'Animika',
    last_name: 'Das',
    email: 'animika@technicise.in',
  },
  owner: {
    id: 27,
    phoneNumber: '',
    modifiedDate: '2023-07-07T18:33:56.847837',
    is_terms_condition_accepted: false,
    terms_condition_accept_date: null,
    user: 27,
  },
} 
const loginRes = {
  loading: loadingValue,
  adminLoginDetailsRes: response as GetAdminDetailsRes,
  error: '',
}
test('should create an login success action', () => {
  const expectedAction = {
    loading:loadingValue,
    adminLoginDetailsRes: response as GetAdminDetailsRes,
    error: '',
  }
  expect(loginRes).toEqual(expectedAction)
})

const errorMsg= 'Something went wrong'
const loginError = {
  loading: loadingValue,
  adminLoginDetailsRes: {} as GetAdminDetailsRes,
  error: errorMsg,
}
test('should create an login error action', () => {
  const expectedAction = {
    loading:loadingValue,
    adminLoginDetailsRes: {} as GetAdminDetailsRes,
    error: errorMsg,
  }
  expect(loginError).toEqual(expectedAction)
})
