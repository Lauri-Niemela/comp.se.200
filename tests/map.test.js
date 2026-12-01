import map from '../src/map.js'

describe('map tests', () => {

  test('maps numbers using multiplication', () => {
    expect(
      map([1, 2, 3], n => n * 2)
    ).toEqual([2, 4, 6])
  })

  test('maps numbers using square function', () => {
    expect(
      map([4, 8], n => n * n)
    ).toEqual([16, 64])
  })

  test('returns empty array for empty input array', () => {
    expect(
      map([], n => n * 2)
    ).toEqual([])
  })

  test('returns empty array for null input', () => {
    expect(
      map(null, n => n * 2)
    ).toEqual([])
  })

  test('returns empty array for undefined input', () => {
    expect(
      map(undefined, n => n * 2)
    ).toEqual([])
  })

  test('passes index to iteratee', () => {
    expect(
      map([10, 20, 30], (_, index) => index)
    ).toEqual([0, 1, 2])
  })

  test('passes array to iteratee', () => {
    expect(
      map([1, 2, 3], (_, __, array) => array.length)
    ).toEqual([3, 3, 3])
  })

  test('maps strings to upper case', () => {
    expect(
      map(['a', 'b', 'c'], value => value.toUpperCase())
    ).toEqual(['A', 'B', 'C'])
  })

  test('maps objects to property values', () => {
    expect(
      map(
        [
          { name: 'Alice' },
          { name: 'Bob' }
        ],
        user => user.name
      )
    ).toEqual(['Alice', 'Bob'])
  })

})