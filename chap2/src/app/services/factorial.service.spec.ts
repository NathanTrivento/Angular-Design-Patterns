import { FactorialService } from './factorial.service';

describe('FactorialService', () => {
  let service: FactorialService;

  beforeEach(() => {
    service = new FactorialService();
  });

  it.each([
    [1, 1n],
    [2, 2n],
    [5, 120n],
    [10, 3628800n],
  ])('calculates %i factorial', (n, expected) => {
    expect(service.factorial(n)).toBe(expected);
  });

  it('calculates 1000! exactly', () => {
    const result = service.factorial(1000).toString();

    expect(result).toHaveLength(2568);
    expect(result.endsWith('0'.repeat(249))).toBe(true);
  });

  it.each([0, -1, 1001, 1.5, NaN, Infinity, -Infinity])('rejects invalid input %s', (n) => {
    expect(() => service.factorial(n)).toThrow(RangeError);
  });
});
