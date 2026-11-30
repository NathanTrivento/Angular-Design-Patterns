import { PrimeService } from './prime.service';

describe('PrimeService', () => {
  let service: PrimeService;

  beforeEach(() => {
    service = new PrimeService();
  });

  it('returns the first prime numbers in order', () => {
    expect(service.primeNumbers(10)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });

  it('returns no primes for zero or negative counts', () => {
    expect(service.primeNumbers(0)).toEqual([]);
    expect(service.primeNumbers(-3)).toEqual([]);
  });

  it('floors fractional counts and returns no primes for NaN', () => {
    expect(service.primeNumbers(3.9)).toEqual([2, 3, 5]);
    expect(service.primeNumbers(NaN)).toEqual([]);
  });

  it('caps the number of generated primes at 1000', () => {
    const primes = service.primeNumbers(1001);

    expect(primes).toHaveLength(1000);
    expect(primes[0]).toBe(2);
    expect(primes[999]).toBe(7919);
    expect(service.primeNumbers(Infinity)).toEqual(primes);
  });
});
