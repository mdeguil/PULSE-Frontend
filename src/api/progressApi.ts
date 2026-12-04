import progressData from '../data/progress.json'
import type { Progress } from '../types/progress.types'
import { readJson } from './jsonData'

export const progressApi = {
  getMine: () => readJson<Progress>(progressData),
}
