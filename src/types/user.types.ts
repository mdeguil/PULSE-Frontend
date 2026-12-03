export type Role = 'USER' | 'FUNCTIONAL_ADMIN'

export interface CurrentUser {
  userId: string
  displayName: string
  role: Role
}
