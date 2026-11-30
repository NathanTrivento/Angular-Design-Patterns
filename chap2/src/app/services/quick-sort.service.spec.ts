import { QuickSortService } from './quick-sort.service';

describe('QuickSortService', () => {
  let service: QuickSortService;

  beforeEach(() => {
    service = new QuickSortService();
  });

  it('sorts an array in ascending numeric order', () => {
    expect(service.quickSort([7, -2, 4, 0, 1])).toEqual([-2, 0, 1, 4, 7]);
  });

  it('preserves duplicate values in arrays', () => {
    expect(service.quickSort([3, 1, 3, 2, 1])).toEqual([1, 1, 2, 3, 3]);
  });

  it('sorts fractional numbers by numeric value', () => {
    expect(service.quickSort([1.25, -0.5, 1.2, 0])).toEqual([-0.5, 0, 1.2, 1.25]);
  });

  it('sorts numbers from a Set', () => {
    expect(service.quickSort(new Set([8, -1, 4, 2]))).toEqual([-1, 2, 4, 8]);
  });

  it('returns an empty result for empty input', () => {
    expect(service.quickSort([])).toEqual([]);
    expect(service.quickSort(new Set())).toEqual([]);
  });

  it('returns a sorted copy without mutating an array input', () => {
    const input = [5, 2, 4, 1, 3];

    const result = service.quickSort(input);

    expect(result).toEqual([1, 2, 3, 4, 5]);
    expect(result).not.toBe(input);
    expect(input).toEqual([5, 2, 4, 1, 3]);
  });

  it('handles already sorted and reverse-sorted arrays', () => {
    expect(service.quickSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    expect(service.quickSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
  });

  it('handles the maximum allowed input size', () => {
    const input = Array.from({ length: 1000 }, (_, index) => 999 - index);

    expect(service.quickSort(input)).toEqual(Array.from({ length: 1000 }, (_, index) => index));
  });

  it('rejects arrays and sets with more than 1000 values', () => {
    expect(() => service.quickSort(Array.from({ length: 1001 }, (_, index) => index))).toThrow(
      RangeError,
    );
    expect(() =>
      service.quickSort(new Set(Array.from({ length: 1001 }, (_, index) => index))),
    ).toThrow(RangeError);
  });

  it.each([NaN, Infinity, -Infinity])('rejects non-finite value %s', (value) => {
    expect(() => service.quickSort([1, value, 2])).toThrow(RangeError);
    expect(() => service.quickSort(new Set([value]))).toThrow(RangeError);
  });
});
