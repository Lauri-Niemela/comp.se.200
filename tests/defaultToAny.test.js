import defaultToAny from '../src/defaultToAny.js'

describe('defaultToAny tests', () => {

  test('returns original value when value is valid', () => {
    expect(
      defaultToAny(1, 10, 20)
    ).toBe(1)
  })

  test('returns first default value when value is undefined', () => {
    expect(
      defaultToAny(undefined, 10, 20)
    ).toBe(10)
  })

  test('returns first non-null default value', () => {
    expect(
      defaultToAny(undefined, null, 20)
    ).toBe(20)
  })

  test('returns NaN when all provided values are invalid', () => {
    expect(
      Number.isNaN(defaultToAny(undefined, null, NaN))
    ).toBe(true)
  })

  test('returns false instead of default value', () => {
    expect(
      defaultToAny(false, true, true)
    ).toBe(false)
  })

  test('returns empty string instead of default value', () => {
    expect(
      defaultToAny('', 'default')
    ).toBe('')
  })

  test('returns zero instead of default value', () => {
    expect(
      defaultToAny(0, 100)
    ).toBe(0)
  })

  test('returns first valid default among multiple defaults', () => {
    expect(
      defaultToAny(undefined, null, undefined, 50, 100)
    ).toBe(50)
  })

  test('returns undefined when no defaults are provided', () => {
    expect(
      defaultToAny(undefined)
    ).toBeUndefined()
  })

  test('returns null when original value is null and no defaults exist', () => {
    expect(
      defaultToAny(null)
    ).toBeNull()
  })

})