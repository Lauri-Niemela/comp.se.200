import reduce from '../src/reduce.js';

describe('reduce - Manual Tests', () => {

    test('sums array values with initial accumulator', () => {
        const result = reduce([1, 2, 3], (sum, n) => sum + n, 0);
        expect(result).toBe(6);
    });

    test('sums array values without initial accumulator', () => {
        const result = reduce([1, 2, 3], (sum, n) => sum + n);
        expect(result).toBe(6);
    });

    test('multiplies array values', () => {
        const result = reduce([2, 3, 4], (product, n) => product * n, 1);
        expect(result).toBe(24);
    });

    test('works with object collections', () => {
        const result = reduce(
            { a: 1, b: 2, c: 3 },
            (sum, value) => sum + value,
            0
        );

        expect(result).toBe(6);
    });

    test('returns accumulator for empty array', () => {
        const result = reduce([], (sum, n) => sum + n, 10);

        expect(result).toBe(10);
    });

});