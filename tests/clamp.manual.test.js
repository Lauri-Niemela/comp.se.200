import clamp from '../src/clamp.js';

describe('clamp - Manual Tests', () => {
    
    test('clamps above upper bound', () => {
    expect(clamp(10, -5, 5)).toBe(5);
  });

  test('clamps below lower bound', () => {
    expect(clamp(-10, -5, 5)).toBe(-5);
  });

  test('returns value inside range', () => {
    expect(clamp(1, -5, 5)).toBe(1);
  });

  test('returns lower boundary', () => {
    expect(clamp(-5, -5, 5)).toBe(-5);
  });

  test('returns upper boundary', () => {
    expect(clamp(5, -5, 5)).toBe(5);
  });

  test('negative range', () => {
    expect(clamp(-1, -10, -5)).toBe(-5);
  });

  test('value below minimum', () => {
    expect(clamp(1, 5, 10)).toBe(5);
  });

});