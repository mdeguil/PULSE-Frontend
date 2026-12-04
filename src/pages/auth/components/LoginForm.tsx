import { useState, type FormEvent } from 'react'
import Button from '../../../components/ui/Button'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError(
      !email.trim() || !password
        ? 'Renseignez votre adresse e-mail et votre mot de passe.'
        : 'Oups, ces identifiants ne correspondent pas. Vérifiez votre adresse e-mail et votre mot de passe, puis réessayez.',
    )
  }

  return (
    <section aria-labelledby="login-title">
      <p className="login-greeting font-hand text-[30px] text-brand">Ravi de vous revoir !</p>
      <h1 id="login-title" className="mt-1 text-[36px] leading-tight font-bold tracking-tight text-ink">
        Se connecter
      </h1>

      <form className="mt-8 flex flex-col gap-[25px]" onSubmit={handleSubmit} noValidate>
        <FormField label="Adresse e-mail" htmlFor="login-email">
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            className={fieldControlClass}
            placeholder="prenom.nom@entreprise.fr"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </FormField>

        <FormField label="Mot de passe" htmlFor="login-password">
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            className={fieldControlClass}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>

        <Button type="submit" fullWidth className="mt-2">
          Se connecter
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
