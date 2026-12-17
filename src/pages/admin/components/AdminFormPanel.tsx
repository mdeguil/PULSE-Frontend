import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import Button from '../../../components/ui/Button'
import { getErrorMessage } from '../../../utils/errorMessages'

interface AdminFormPanelProps {
  title: string
  backTo: string
  readOnlyMessage?: string
  validate: () => string | null
  onSubmit: () => Promise<void>
  children: ReactNode
}

export default function AdminFormPanel({ title, backTo, readOnlyMessage, validate, onSubmit, children }: AdminFormPanelProps) {
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const isReadOnly = Boolean(readOnlyMessage)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }
    setIsSaving(true)
    try {
      await onSubmit()
    } catch (err) {
      setError(getErrorMessage(err))
      setIsSaving(false)
    }
  }

  return (
    <section className="bg-surface p-[29px]" aria-labelledby="admin-form-title">
      <h2 id="admin-form-title" className="text-[22px] font-bold tracking-tight text-ink">
        {title}
      </h2>
      {readOnlyMessage && <p className="mt-1.5 text-[13px] text-ink-soft">{readOnlyMessage}</p>}

      <form className="mt-[25px]" onSubmit={handleSubmit} noValidate>
        <fieldset disabled={isReadOnly || isSaving} className="grid grid-cols-1 gap-x-4 gap-y-[22px] md:grid-cols-2">
          {children}
        </fieldset>

        {error && (
          <p role="alert" className="mt-5 text-[13px] font-medium text-brand">
            {error}
          </p>
        )}

        <div className="mt-[25px] flex items-center gap-5">
          {!isReadOnly && (
            <Button type="submit" disabled={isSaving}>
              {isSaving ? 'Enregistrement…' : 'Enregistrer'}
            </Button>
          )}
          <Link to={backTo} className="text-[15px] font-bold text-brand">
            {isReadOnly ? 'Retour à la liste' : 'Annuler'}
          </Link>
        </div>
      </form>
    </section>
  )
}
