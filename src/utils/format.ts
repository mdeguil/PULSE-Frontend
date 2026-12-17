const numberFormatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

export function getBaseUnit(unit: string): string {
  return unit.split('/')[0].trim()
}

export function formatTarget({ targetValue, unit }: { targetValue: number; unit: string }): string {
  return `${formatNumber(targetValue)} ${unit.replace('/', ' / ')}`
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count > 1 ? plural : singular}`
}

export function getFirstName(displayName: string): string {
  return displayName.split(' ')[0]
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}
