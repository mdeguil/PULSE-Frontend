import participationsData from '../data/participations.json'
import type { Participation } from '../types/challenge.types'
import { readJson } from './jsonData'

export const participationApi = {
  getMine: () => readJson<Participation[]>(participationsData),
}
