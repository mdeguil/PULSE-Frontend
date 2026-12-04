import challengesData from '../data/challenges.json'
import type { Challenge } from '../types/challenge.types'
import { readJson } from './jsonData'

export const challengeApi = {
  getAll: () => readJson<Challenge[]>(challengesData),
}
