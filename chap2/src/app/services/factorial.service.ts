import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FactorialService {
  private readonly maxInput = 1000;

  /**
   * Calculates the factorial of a given number.
   * @param n The number for which to calculate the factorial (1 to 1000).
   * @returns The factorial of the specified number as a bigint.
   * @throws {RangeError} If the input is not an integer between 1 and 1000.
   */
  public factorial(n: number): bigint {
    if (!Number.isInteger(n) || n < 1 || n > this.maxInput) {
      throw new RangeError('Factorial input must be an integer between 1 and 1000.');
    }

    let result = 1n;
    for (let factor = 2; factor <= n; factor++) {
      result *= BigInt(factor);
    }

    return result;
  }
}
