import { MOCK_ROLE } from '../constants/config'
import adminData from '../mocks/admin.json'
import meData from '../mocks/me.json'
import type { CurrentUser } from '../types/user.types'
import { readJson } from './jsonData'

export const meApi = {
  get: () => readJson<CurrentUser>(MOCK_ROLE === 'FUNCTIONAL_ADMIN' ? adminData : meData),
}
