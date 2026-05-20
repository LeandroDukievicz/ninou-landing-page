import { describe, expect, it } from 'vitest';
import { nextIndex, normalizeIndex } from '../src/lib/carousel.js';

describe('carousel helpers', () => {
  it('wraps indexes into range', () => {
    expect(normalizeIndex(0, 4)).toBe(0);
    expect(normalizeIndex(4, 4)).toBe(0);
    expect(normalizeIndex(-1, 4)).toBe(3);
  });

  it('advances to the next index in a loop', () => {
    expect(nextIndex(0, 4)).toBe(1);
    expect(nextIndex(3, 4)).toBe(0);
  });
});
