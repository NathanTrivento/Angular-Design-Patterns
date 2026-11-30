import { Injectable } from '@angular/core';

@Injectable()
export class FibonacciService {
  /**
   * Generates the Fibonacci sequence up to the specified number of terms.
   * @param amount The number of terms to generate (maximum 1000).
   * @returns A string containing the Fibonacci sequence separated by spaces.
   */
  public fibonacciOrder(amount: number): string {
    const terms: number[] = [];
    let previous = 0;
    let current = 1;
    const count = Math.min(Math.floor(amount), 1000);

    for (let i = 0; i < count; i++) {
      terms.push(previous);
      [previous, current] = [current, previous + current];
    }

    return terms.join(' ');
  }
}
