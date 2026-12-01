import clamp from '../src/clamp.js';

describe('clamp - AI Generated Tests', () => {

    test('returns value when within range', () => {
        expect(clamp(5, 0, 10)).toBe(5);
    });

    test('returns lower bound when value is below range', () => {
        expect(clamp(-5, 0, 10)).toBe(0);
    });

    test('returns upper bound when value is above range', () => {
        expect(clamp(20, 0, 10)).toBe(10);
    });

    test('returns exact lower boundary', () => {
        expect(clamp(0, 0, 10)).toBe(0);
    });

    test('returns exact upper boundary', () => {
        expect(clamp(10, 0, 10)).toBe(10);
    });

    test('works with negative ranges', () => {
        expect(clamp(-15, -10, -5)).toBe(-10);
    });

    test('works when value equals lower bound', () => {
        expect(clamp(-10, -10, -5)).toBe(-10);
    });

    test('works when value equals upper bound', () => {
        expect(clamp(-5, -10, -5)).toBe(-5);
    });

    test('handles floating point values', () => {
        expect(clamp(5.5, 0, 10)).toBe(5.5);
    });

});