import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BubbleSortService {
  private readonly maxInputLength = 1000;

  /**
   * Sorts an array or set of numbers using the bubble sort algorithm.
   * @param input The array or set of numbers to sort.
   * @returns A new array containing the sorted numbers.
   * @throws {RangeError} If the input contains more than 1000 numbers or non-finite numbers.
   */
  public bubbleSort(input: readonly number[] | ReadonlySet<number>): number[] {
    const values = Array.from(input);

    if (values.length > this.maxInputLength) {
      throw new RangeError('Bubble sort supports at most 1000 numbers.');
    }

    if (!values.every(Number.isFinite)) {
      throw new RangeError('Bubble sort only supports finite numbers.');
    }

    for (let pass = 0; pass < values.length - 1; pass++) {
      for (let index = 0; index < values.length - pass - 1; index++) {
        if (values[index] > values[index + 1]) {
          [values[index], values[index + 1]] = [values[index + 1], values[index]];
        }
      }
    }

    return values;
  }
}
