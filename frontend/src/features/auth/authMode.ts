export type AuthMode = 'signUp' | 'logIn'

const authModeParameter = 'auth'

export const signUpPath = '/'
export const logInPath = `/?${authModeParameter}=logIn`

export const readAuthMode = (searchParameters: URLSearchParams): AuthMode =>
  searchParameters.get(authModeParameter) === 'logIn' ? 'logIn' : 'signUp'
