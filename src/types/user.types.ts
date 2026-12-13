export type Role = 'USER' | 'FUNCTIONAL_ADMIN'

export interface CurrentUser {
  userId: string
  displayName: string
  role: Role
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface Session extends CurrentUser {
  accessToken: string
  tokenType: string
  expiresIn: number
}
