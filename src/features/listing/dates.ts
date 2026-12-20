const timeZone = 'Africa/Johannesburg'

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-ZA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  })
}

export function isInThePast(value: string) {
  return new Date(value).getTime() < Date.now()
}
