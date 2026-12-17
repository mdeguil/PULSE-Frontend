import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import Button from '../../../components/ui/Button'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'
import { useAuth } from '../../../hooks/useAuth'
import { getHomePath } from '../../../utils/auth'
import { getErrorMessage } from '../../../utils/errorMessages'
import { fieldErrorId } from '../../../utils/form'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({})
  const [isPending, setIsPending] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const errors = {
      email: email.trim() ? undefined : 'Renseignez votre adresse e-mail.',
      password: password ? undefined : 'Renseignez votre mot de passe.',
    }
    setFieldErrors(errors)
    setError(null)
    if (errors.email || errors.password) {
      return
    }
    setIsPending(true)
    try {
      const user = await login({ email: email.trim(), password })
      navigate(getHomePath(user.role), { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
      setIsPending(false)
    }
  }

  return (
    <section aria-labelledby="login-title">
      <p className="login-greeting font-hand text-[30px] text-brand">Ravi de vous revoir !</p>
      <h1 id="login-title" className="mt-1 text-[36px] leading-tight font-bold tracking-tight text-ink">
        Se connecter
      </h1>

      <form className="mt-8 flex flex-col gap-[25px]" onSubmit={handleSubmit} noValidate>
        <FormField label="Adresse e-mail" htmlFor="login-email" error={fieldErrors.email}>
          <input
            id="login-email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? fieldErrorId('login-email') : undefined}
            type="email"
            autoComplete="username"
            className={fieldControlClass}
            placeholder="prenom.nom@entreprise.fr"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </FormField>

        <FormField label="Mot de passe" htmlFor="login-password" error={fieldErrors.password}>
          <input
            id="login-password"
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? fieldErrorId('login-password') : undefined}
            type="password"
            autoComplete="current-password"
            className={fieldControlClass}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>

        <Button type="submit" fullWidth className="mt-2" disabled={isPending}>
          {isPending ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>

      {error && (
        <p role="alert" className="mt-[18px] flex gap-3 bg-surface px-4 py-3.5 text-[14px] leading-relaxed text-ink-soft">
          <svg viewBox="0 0 24 24" className="mt-0.5 size-[18px] shrink-0 text-ink" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v5.5M12 16.5v.01" />
          </svg>
          {error}
        </p>
      )}
    </section>
  )
}
