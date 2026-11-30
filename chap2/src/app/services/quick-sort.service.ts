import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class QuickSortService {
  private readonly maxInputLength = 1000;

  /**
   * Sorts an array or set of numbers using the quick sort algorithm.
   * @param input The array or set of numbers to sort.
   * @returns A new array containing the sorted numbers.
   * @throws {RangeError} If the input contains more than 1000 numbers or non-finite numbers.
   */
  public quickSort(input: readonly number[] | ReadonlySet<number>): number[] {
    const values = Array.from(input);

    if (values.length > this.maxInputLength) {
      throw new RangeError('Quick sort supports at most 1000 numbers.');
    }

    if (!values.every(Number.isFinite)) {
      throw new RangeError('Quick sort only supports finite numbers.');
    }

    this.sortRange(values, 0, values.length - 1);
    return values;
  }

  private sortRange(values: number[], left: number, right: number): void {
    if (left >= right) {
      return;
    }

    const pivot = values[Math.floor((left + right) / 2)];
    let low = left;
    let high = right;

    while (low <= high) {
      while (values[low] < pivot) {
        low++;
      }
      while (values[high] > pivot) {
        high--;
      }

      if (low <= high) {
        [values[low], values[high]] = [values[high], values[low]];
        low++;
        high--;
      }
    }

    if (left < high) {
      this.sortRange(values, left, high);
    }
    if (low < right) {
      this.sortRange(values, low, right);
    }
  }
}
