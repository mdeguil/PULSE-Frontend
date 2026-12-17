import { useLocation } from 'react-router'

export default function SuccessMessage() {
  const message = (useLocation().state as { message?: string } | null)?.message

  if (!message) return null
  return (
    <p role="status" className="text-[14px] font-semibold text-success">
      {message}
    </p>
  )
}
