import isEmpty from '../src/isEmpty.js'

describe('isEmpty Tests', () => {

  test('returns true for null', () => {
    expect(isEmpty(null)).toBe(true)
  })

  test('returns true for undefined', () => {
    expect(isEmpty(undefined)).toBe(true)
  })

  test('returns true for empty array', () => {
    expect(isEmpty([])).toBe(true)
  })

  test('returns false for non-empty array', () => {
    expect(isEmpty([1, 2, 3])).toBe(false)
  })

  test('returns true for empty string', () => {
    expect(isEmpty('')).toBe(true)
  })

  test('returns false for non-empty string', () => {
    expect(isEmpty('abc')).toBe(false)
  })

  test('returns true for empty object', () => {
    expect(isEmpty({})).toBe(true)
  })

  test('returns false for object with properties', () => {
    expect(isEmpty({ a: 1 })).toBe(false)
  })

  test('returns true for empty Map', () => {
    expect(isEmpty(new Map())).toBe(true)
  })

  test('returns false for non-empty Map', () => {
    expect(isEmpty(new Map([['a', 1]]))).toBe(false)
  })

  test('returns true for empty Set', () => {
    expect(isEmpty(new Set())).toBe(true)
  })

  test('returns false for non-empty Set', () => {
    expect(isEmpty(new Set([1]))).toBe(false)
  })

  test('returns true for number', () => {
    expect(isEmpty(1)).toBe(true)
  })

  test('returns true for boolean', () => {
    expect(isEmpty(true)).toBe(true)
  })

})