import { Injectable } from '@angular/core';

@Injectable()
export class PrimeService {
  /**
   * Generates a list of prime numbers up to the specified amount.
   * @param amount The number of prime numbers to generate (maximum 1000).
   * @returns An array containing the generated prime numbers.
   */
  public primeNumbers(amount: number): number[] {
    const primes: number[] = [];
    const count = Math.min(Math.floor(amount), 1000);
    let candidate = 2;

    while (primes.length < count) {
      const isPrime = primes.every((prime) => prime * prime > candidate || candidate % prime !== 0);

      if (isPrime) {
        primes.push(candidate);
      }

      candidate++;
    }

    return primes;
  }
}
