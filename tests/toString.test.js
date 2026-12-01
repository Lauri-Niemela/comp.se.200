import toString from '../src/toString.js'

describe('toString tests', () => {

  test('returns string unchanged', () => {
    expect(toString('hello')).toBe('hello')
  })

  test('returns empty string for null', () => {
    expect(toString(null)).toBe('')
  })

  test('returns string representation of number', () => {
    expect(toString(123)).toBe('123')
  })

  test('returns string representation of boolean', () => {
    expect(toString(true)).toBe('true')
  })

  test('preserves negative zero', () => {
    expect(toString(-0)).toBe('-0')
  })

  test('converts empty array to empty string', () => {
    expect(toString([])).toBe('')
  })

  test('converts array of numbers', () => {
    expect(toString([1, 2, 3])).toBe('1,2,3')
  })

  test('converts nested array values recursively', () => {
    expect(toString([1, [2, 3]])).toBe('1,2,3')
  })

  test('converts array containing null', () => {
    expect(toString([1, null, 3])).toBe('1,,3')
  })

  test('converts symbol to string', () => {
    expect(toString(Symbol('test'))).toBe('Symbol(test)')
  })

  test('returns empty string for undefined', () => {
  expect(toString(undefined)).toBe('')
  })

})