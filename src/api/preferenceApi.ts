import preferencesData from '../data/preferences.json'
import type { Preference } from '../types/preference.types'
import { readJson } from './jsonData'

export const preferenceApi = {
  getMine: () => readJson<Preference>(preferencesData),
}
