import defaultTo from '../src/defaultTo.js';

describe('defaultTo - AI Generated Tests', () => {

    test('returns original number value', () => {
        expect(defaultTo(42, 10)).toBe(42);
    });

    test('returns default value for undefined', () => {
        expect(defaultTo(undefined, 10)).toBe(10);
    });

    test('returns default value for null', () => {
        expect(defaultTo(null, 10)).toBe(10);
    });

    test('returns false unchanged', () => {
        expect(defaultTo(false, true)).toBe(false);
    });

    test('returns empty string unchanged', () => {
        expect(defaultTo('', 'default')).toBe('');
    });

    test('returns zero unchanged', () => {
        expect(defaultTo(0, 100)).toBe(0);
    });

    test('returns empty array unchanged', () => {
        expect(defaultTo([], [1, 2, 3])).toEqual([]);
    });

    test('returns empty object unchanged', () => {
        expect(defaultTo({}, { value: 1 })).toEqual({});
    });

    test('returns NaN as implemented', () => {
        expect(Number.isNaN(defaultTo(NaN, 10))).toBe(true);
    });

});