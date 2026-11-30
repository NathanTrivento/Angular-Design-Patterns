import { Injectable } from '@angular/core';

@Injectable()
export class PiService {
  /**
   * Generates the digits of the mathematical constant π (pi) up to the specified number of decimal places.
   * @param amount The number of decimal places to generate (maximum 1000).
   * @returns A string representing π with the specified number of decimal places.
   */
  public piNumber(amount: number): string {
    const safeAmount = isFinite(amount) ? Math.floor(amount) : 0;
    const decimalPlaces = Math.max(0, Math.min(safeAmount, 1000));
    const digitCount = decimalPlaces + 1;
    const arrayLength = Math.floor((digitCount * 10) / 3) + 1;
    const remainders: number[] = [];

    for (let i = 0; i < arrayLength; i++) {
      remainders[i] = 2;
    }

    let nines = 0;
    let predigit = 0;
    let digits = '';

    for (let j = 0; j < digitCount; j++) {
      let q = 0;

      for (let i = arrayLength; i > 0; i--) {
        const x = 10 * remainders[i - 1] + q * i;
        remainders[i - 1] = x % (2 * i - 1);
        q = Math.floor(x / (2 * i - 1));
      }

      remainders[0] = q % 10;
      q = Math.floor(q / 10);

      if (q === 9) {
        nines++;
      } else if (q === 10) {
        if (j > 0) {
          digits += String(predigit + 1);
        }
        for (let i = 0; i < nines; i++) {
          digits += '0';
        }
        predigit = 0;
        nines = 0;
      } else {
        if (j > 0) {
          digits += String(predigit);
        }
        predigit = q;
        for (let i = 0; i < nines; i++) {
          digits += '9';
        }
        nines = 0;
      }
    }

    digits += String(predigit);
    for (let i = 0; i < nines; i++) {
      digits += '9';
    }

    const piDigits = digits.substring(0, digitCount);
    return decimalPlaces === 0 ? piDigits : piDigits.substring(0, 1) + '.' + piDigits.substring(1);
  }
}
