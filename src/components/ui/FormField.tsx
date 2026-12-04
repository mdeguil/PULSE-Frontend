import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  htmlFor: string
  children: ReactNode
}

export const fieldControlClass =
  'h-11 w-full border border-line bg-white px-3.5 text-[15px] text-ink outline-none transition-colors focus:border-brand disabled:bg-transparent'

export default function FormField({ label, htmlFor, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[13px] font-bold text-ink">
        {label}
      </label>
      {children}
    </div>
  )
}
