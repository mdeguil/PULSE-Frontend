import type { Role } from '../types/user.types'

export function getHomePath(role: Role): string {
  return role === 'FUNCTIONAL_ADMIN' ? '/admin' : '/'
}
