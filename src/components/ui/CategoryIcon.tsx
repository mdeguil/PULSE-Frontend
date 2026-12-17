import type { Category } from '../../types/challenge.types'

const PATHS: Record<Category, string[]> = {
  ACTIVITE: [
    'M7.5 4c1.6 0 2.4 2 2.4 4.4 0 2-.6 3.6-.9 5H6.1c-.4-1.4-1-3-1-5C5.1 6 5.9 4 7.5 4Z',
    'M6.2 16h2.9v1.6a1.45 1.45 0 0 1-2.9 0V16Z',
    'M15.5 7c1.6 0 2.4 2 2.4 4.4 0 2-.6 3.6-.9 5h-2.9c-.4-1.4-1-3-1-5 0-2.4.8-4.4 2.4-4.4Z',
    'M14.2 19h2.9v1.6a1.45 1.45 0 0 1-2.9 0V19Z',
  ],
  SOMMEIL: ['M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z'],
  STRESS: ['M3 8h10a2.5 2.5 0 1 0-2.5-2.5', 'M3 12h15a2.5 2.5 0 1 1-2.5 2.5', 'M3 16h8a2 2 0 1 1-2 2'],
  HYDRATATION: ['M12 3.5s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z'],
  NUTRITION: [
    'M12 7c-1.5-1-5-1.2-6.3 1.8-1.4 3.4.6 9.7 3.6 10.7 1.2.4 1.9-.4 2.7-.4s1.5.8 2.7.4c3-1 5-7.3 3.6-10.7C17 5.8 13.5 6 12 7Z',
    'M12 7c0-2 1-3.5 3-4',
  ],
}

export default function CategoryIcon({ category }: { category: Category }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center bg-surface text-brand">
      <svg
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {PATHS[category].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  )
}
