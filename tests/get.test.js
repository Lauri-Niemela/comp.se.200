import get from '../src/get.js'

describe('get tests', () => {

  const object = {
    a: [
      {
        b: {
          c: 3
        }
      }
    ]
  }

  test('returns value from string path', () => {
    expect(get(object, 'a[0].b.c')).toBe(3)
  })

  test('returns value from array path', () => {
    expect(get(object, ['a', '0', 'b', 'c'])).toBe(3)
  })

  test('returns default value when path does not exist', () => {
    expect(
      get(object, 'a.b.c', 'default')
    ).toBe('default')
  })

  test('returns undefined when path does not exist and no default value is provided', () => {
    expect(
      get(object, 'a.b.c')
    ).toBeUndefined()
  })

  test('returns default value when object is null', () => {
    expect(
      get(null, 'a.b.c', 'default')
    ).toBe('default')
  })

  test('returns default value when object is undefined', () => {
    expect(
      get(undefined, 'a.b.c', 'default')
    ).toBe('default')
  })

  test('returns existing property value', () => {
    expect(
      get({ name: 'Alice' }, 'name')
    ).toBe('Alice')
  })

  test('returns array element by index path', () => {
    expect(
      get([10, 20, 30], '[1]')
    ).toBe(20)
  })

  test('returns falsy value instead of default value', () => {
    expect(
      get({ count: 0 }, 'count', 100)
    ).toBe(0)
  })

  test('returns false instead of default value', () => {
    expect(
      get({ active: false }, 'active', true)
    ).toBe(false)
  })

})