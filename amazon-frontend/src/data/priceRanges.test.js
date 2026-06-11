import { prices } from './priceRanges';

describe('priceRanges data', () => {
  it('contains 8 price ranges', () => {
    expect(prices).toHaveLength(8);
  });

  it('each range has id, name, and array properties', () => {
    prices.forEach((range) => {
      expect(range).toHaveProperty('id');
      expect(range).toHaveProperty('name');
      expect(range).toHaveProperty('array');
      expect(range.array).toHaveLength(2);
    });
  });

  it('first range is "Any" covering 0–50000', () => {
    expect(prices[0]).toEqual({ id: 0, name: 'Any', array: [0, 50000] });
  });

  it('ranges have ascending min values', () => {
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i].array[0]).toBeGreaterThanOrEqual(prices[i - 1].array[0]);
    }
  });

  it('each range min is less than or equal to its max', () => {
    prices.forEach((range) => {
      expect(range.array[0]).toBeLessThanOrEqual(range.array[1]);
    });
  });
});
