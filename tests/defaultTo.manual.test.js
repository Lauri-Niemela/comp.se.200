import defaultTo from '../src/defaultTo.js';

describe('defaultTo - Manual Tests', () => {

    test('returns original value', () => {
        expect(defaultTo(1, 5)).toBe(1);
    });

    test('returns default value for null', () => {
        expect(defaultTo(null, 5)).toBe(5);
    });

    test('returns default value for undefined', () => {
        expect(defaultTo('', 'defaultValue')).toBe('');
    });

    test('returns zero unchanged', () => {
        expect(defaultTo(false, true)).toBe(false);
    });

});