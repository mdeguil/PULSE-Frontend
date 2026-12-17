import { useState } from 'react'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'
import SelectInput from '../../../components/ui/SelectInput'
import { CONTENT_STATUSES, CONTENT_TYPES } from '../../../constants/options'
import { CATEGORIES } from '../../../constants/options'
import type { Category } from '../../../types/challenge.types'
import type { ContentInput, ContentStatus, ContentType } from '../../../types/content.types'
import { validateContent } from '../../../utils/validation'
import AdminFormPanel from './AdminFormPanel'

const EMPTY_CONTENT: ContentInput = { title: '', type: 'ARTICLE', category: 'ACTIVITE', status: 'DRAFT' }

interface ContentFormProps {
  initial?: ContentInput
  onSave: (input: ContentInput) => Promise<void>
}

export default function ContentForm({ initial, onSave }: ContentFormProps) {
  const [values, setValues] = useState<ContentInput>(initial ?? EMPTY_CONTENT)

  const update = <K extends keyof ContentInput>(key: K, value: ContentInput[K]) =>
    setValues((current) => ({ ...current, [key]: value }))

  const input = { ...values, title: values.title.trim() }

  return (
    <AdminFormPanel
      title={initial ? 'Modifier un contenu' : 'Créer un contenu'}
      backTo="/admin/contenus"
      validate={() => validateContent(input)}
      onSubmit={() => onSave(input)}
    >
      <div className="md:col-span-2">
        <FormField label="Titre" htmlFor="content-title">
          <input id="content-title" className={fieldControlClass} value={values.title} onChange={(e) => update('title', e.target.value)} />
        </FormField>
      </div>
      <FormField label="Type" htmlFor="content-type">
        <SelectInput id="content-type" options={CONTENT_TYPES} value={values.type} onChange={(e) => update('type', e.target.value as ContentType)} />
      </FormField>
      <FormField label="Catégorie" htmlFor="content-category">
        <SelectInput id="content-category" options={CATEGORIES} value={values.category} onChange={(e) => update('category', e.target.value as Category)} />
      </FormField>
      <FormField label="Statut" htmlFor="content-status">
        <SelectInput id="content-status" options={CONTENT_STATUSES} value={values.status} onChange={(e) => update('status', e.target.value as ContentStatus)} />
      </FormField>
    </AdminFormPanel>
  )
}
