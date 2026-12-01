import toNumber from '../src/toNumber.js'

describe('toNumber tests', () => {

  test('returns number unchanged', () => {
    expect(toNumber(3.2)).toBe(3.2)
  })

  test('converts numeric string', () => {
    expect(toNumber('3.2')).toBe(3.2)
  })

  test('trims whitespace before conversion', () => {
    expect(toNumber('  42  ')).toBe(42)
  })

  test('converts binary string', () => {
    expect(toNumber('0b1010')).toBe(10)
  })

  test('converts octal string', () => {
    expect(toNumber('0o10')).toBe(8)
  })

  test('returns NaN for signed hexadecimal string', () => {
    expect(Number.isNaN(toNumber('-0x1'))).toBe(true)
  })

  test('returns NaN for symbol', () => {
    expect(Number.isNaN(toNumber(Symbol('test')))).toBe(true)
  })

  test('converts boolean true to 1', () => {
    expect(toNumber(true)).toBe(1)
  })

  test('converts boolean false to 0', () => {
    expect(toNumber(false)).toBe(0)
  })

  test('converts null to 0', () => {
    expect(toNumber(null)).toBe(0)
  })

  test('returns NaN for undefined', () => {
    expect(Number.isNaN(toNumber(undefined))).toBe(true)
  })

  test('converts object using valueOf', () => {
    expect(
      toNumber({
        valueOf() {
          return 5
        }
      })
    ).toBe(5)
  })

  test('converts Number object', () => {
    expect(toNumber(new Number(7))).toBe(7)
  })

})