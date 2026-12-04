import type { SelectHTMLAttributes } from 'react'
import { fieldControlClass } from './FormField'

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: string[]
}

export default function SelectInput({ options, className = '', ...props }: SelectInputProps) {
  return (
    <select className={`select-input ${fieldControlClass} pr-9 ${className}`} {...props}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
