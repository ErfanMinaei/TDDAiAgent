import { discount } from './discount';

describe('discount', () => {
  it('should calculate the discounted price for normal values', () => {
    expect(discount(100, 10)).toBe(90);
    expect(discount(50, 0)).toBe(50);
    expect(discount(50, 100)).toBe(0);
    expect(discount(99.99, 10)).toBe(89.99);
  });

  it('should round to the nearest cent', () => {
    expect(discount(10, 33.333)).toBe(6.67);
    expect(discount(19.99, 15)).toBe(16.99);
  });

  it('should throw RangeError for invalid price values', () => {
    expect(() => discount(-1, 10)).toThrow(RangeError);
    expect(() => discount(NaN, 10)).toThrow(RangeError);
    expect(() => discount(Infinity, 10)).toThrow(RangeError);
    expect(() => discount(-Infinity, 10)).toThrow(RangeError);
  });

  it('should throw RangeError for invalid percent values', () => {
    expect(() => discount(100, -1)).toThrow(RangeError);
    expect(() => discount(100, 101)).toThrow(RangeError);
    expect(() => discount(100, NaN)).toThrow(RangeError);
    expect(() => discount(100, Infinity)).toThrow(RangeError);
  });
});
