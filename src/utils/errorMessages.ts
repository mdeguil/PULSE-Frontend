import { ApiError } from '../api/apiError'

const MESSAGES: Record<string, string> = {
  NETWORK_ERROR: 'Impossible de joindre le serveur. Vérifiez votre connexion.',
  AUTH_INVALID_TOKEN: 'Votre session a expiré. Merci de vous reconnecter.',
  ACCESS_DENIED: "Vous n'avez pas accès à cette page.",
  NOT_FOUND: "Cet élément n'existe pas ou plus.",
  VALIDATION_ERROR: 'Certaines informations sont invalides.',
  GOAL_NOT_MODIFIABLE: 'Cet objectif est terminé et ne peut plus être modifié.',
  CHALLENGE_NOT_JOINABLE: 'Ce défi ne peut pas être rejoint pour le moment.',
  PARTICIPATION_NOT_ACTIVE: 'Vous ne participez plus à ce défi.',
  INVALID_STATUS_TRANSITION: 'Ce changement de statut n’est pas autorisé.',
}

const DEFAULT_MESSAGE = 'Une erreur est survenue. Réessayez dans un instant.'

export function getErrorMessage(error: unknown): string {
  return error instanceof ApiError ? (MESSAGES[error.code] ?? DEFAULT_MESSAGE) : DEFAULT_MESSAGE
}
