export function toLocalDateString(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDays(dateString, days) {
  const [year, month, day] = dateString.split('-').map(Number)
  return toLocalDateString(new Date(year, month - 1, day + days))
}
