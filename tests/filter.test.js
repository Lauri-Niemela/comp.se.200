import filter from '../src/filter.js'

describe('filter tests', () => {

  test('filters even numbers', () => {
    expect(
      filter([1, 2, 3, 4], n => n % 2 === 0)
    ).toEqual([2, 4])
  })

  test('filters values greater than two', () => {
    expect(
      filter([1, 2, 3, 4], n => n > 2)
    ).toEqual([3, 4])
  })

  test('returns empty array when no elements match', () => {
    expect(
      filter([1, 2, 3], n => n > 10)
    ).toEqual([])
  })

  test('returns empty array for empty input array', () => {
    expect(
      filter([], () => true)
    ).toEqual([])
  })

  test('returns all elements when predicate always returns true', () => {
    expect(
      filter([1, 2, 3], () => true)
    ).toEqual([1, 2, 3])
  })

  test('returns empty array when predicate always returns false', () => {
    expect(
      filter([1, 2, 3], () => false)
    ).toEqual([])
  })

  test('passes index to predicate', () => {
    expect(
      filter([10, 20, 30], (_, index) => index === 1)
    ).toEqual([20])
  })

  test('passes array to predicate', () => {
    expect(
      filter([1, 2, 3], (_, __, array) => array.length === 3)
    ).toEqual([1, 2, 3])
  })

})