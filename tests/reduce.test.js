import reduce from '../src/reduce.js';

describe('reduce()', () => {

    test('sums array values with accumulator', () => {
        expect(
            reduce([1, 2, 3], (sum, n) => sum + n, 0)
        ).toBe(6);
    });

    test('sums array values without accumulator', () => {
        expect(
            reduce([1, 2, 3], (sum, n) => sum + n)
        ).toBe(6);
    });

    test('multiplies array values', () => {
        expect(
            reduce([2, 3, 4], (product, n) => product * n, 1)
        ).toBe(24);
    });

    test('works with object collections', () => {
        expect(
            reduce(
                { a: 1, b: 2, c: 3 },
                (sum, value) => sum + value,
                0
            )
        ).toBe(6);
    });

    test('returns accumulator for empty array', () => {
        expect(
            reduce([], (sum, n) => sum + n, 10)
        ).toBe(10);
    });

    test('concatenates strings', () => {
        expect(
            reduce(
                ['a', 'b', 'c'],
                (acc, value) => acc + value,
                ''
            )
        ).toBe('abc');
    });

    test('handles negative values', () => {
        expect(
            reduce(
                [-1, -2, -3],
                (acc, value) => acc + value,
                0
            )
        ).toBe(-6);
    });

});