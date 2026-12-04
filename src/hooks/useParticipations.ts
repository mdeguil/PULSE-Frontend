import { useContext } from 'react'
import { ParticipationsContext } from '../context/participationsContext'

export function useParticipations() {
  const context = useContext(ParticipationsContext)
  if (!context) {
    throw new Error('useParticipations must be used inside ParticipationsProvider')
  }
  return context
}
