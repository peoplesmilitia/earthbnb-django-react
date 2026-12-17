import { describe, expect, test } from 'vitest'
import formatCurrency from '../utils/formatCurrency'
import { addDays, toLocalDateString } from '../utils/dates'

describe('formatCurrency', () => {
  test('formats numbers and numeric strings with separators and two decimals', () => {
    expect(formatCurrency(73967)).toBe('$73,967.00')
    expect(formatCurrency('150.5')).toBe('$150.50')
  })

  test('falls back to zero for missing values', () => {
    expect(formatCurrency(null)).toBe('$0.00')
    expect(formatCurrency(undefined)).toBe('$0.00')
  })
})

describe('dates', () => {
  test('uses the local calendar date instead of UTC', () => {
    expect(toLocalDateString(new Date(2026, 11, 16, 23, 30))).toBe('2026-12-16')
  })

  test('adds days across month and year boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01')
  })
})
