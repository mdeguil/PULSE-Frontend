export function nextId(prefix: string, ids: string[]): string {
  const max = Math.max(0, ...ids.map((id) => Number(id.split('-')[1]) || 0))
  return `${prefix}-${String(max + 1).padStart(3, '0')}`
}
