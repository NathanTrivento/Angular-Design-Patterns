import { BubbleSortService } from './bubble-sort.service';

describe('BubbleSortService', () => {
  let service: BubbleSortService;

  beforeEach(() => {
    service = new BubbleSortService();
  });

  it('sorts an array in ascending numeric order', () => {
    expect(service.bubbleSort([7, -2, 4, 0, 1])).toEqual([-2, 0, 1, 4, 7]);
  });

  it('preserves duplicate values and sorts fractional numbers', () => {
    expect(service.bubbleSort([1.25, 3, -0.5, 3, 1.2])).toEqual([-0.5, 1.2, 1.25, 3, 3]);
  });

  it('sorts numbers from a Set', () => {
    expect(service.bubbleSort(new Set([8, -1, 4, 2]))).toEqual([-1, 2, 4, 8]);
  });

  it('returns an empty result for empty input', () => {
    expect(service.bubbleSort([])).toEqual([]);
    expect(service.bubbleSort(new Set())).toEqual([]);
  });

  it('returns a sorted copy without mutating an array input', () => {
    const input = [5, 2, 4, 1, 3];

    const result = service.bubbleSort(input);

    expect(result).toEqual([1, 2, 3, 4, 5]);
    expect(result).not.toBe(input);
    expect(input).toEqual([5, 2, 4, 1, 3]);
  });

  it('handles already sorted and reverse-sorted arrays', () => {
    expect(service.bubbleSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    expect(service.bubbleSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
  });

  it('rejects inputs with more than 1000 values', () => {
    expect(() => service.bubbleSort(Array.from({ length: 1001 }, (_, index) => index))).toThrow(
      RangeError,
    );
  });

  it.each([NaN, Infinity, -Infinity])('rejects non-finite value %s', (value) => {
    expect(() => service.bubbleSort([1, value, 2])).toThrow(RangeError);
  });
});
