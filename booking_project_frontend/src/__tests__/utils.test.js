import { describe, expect, test } from 'vitest'
import { addDays, toLocalDateString } from '../utils/dates'

describe('dates', () => {
  test('uses the local calendar date instead of UTC', () => {
    expect(toLocalDateString(new Date(2026, 11, 16, 23, 30))).toBe('2026-12-16')
  })

  test('adds days across month and year boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01')
  })
})
