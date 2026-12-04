import challengesData from '../data/challenges.json'
import contentsData from '../data/contents.json'
import type { Challenge } from '../types/challenge.types'
import type { Content } from '../types/content.types'
import { readJson } from './jsonData'

export const adminApi = {
  getChallenges: () => readJson<Challenge[]>(challengesData),
  getContents: () => readJson<Content[]>(contentsData),
}
