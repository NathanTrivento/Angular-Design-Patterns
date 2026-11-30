import { Injectable } from '@angular/core';

@Injectable()
export class TriangleService {
  private static startOfAlphabet = 97;

  constructor() {}

  /**
   * Computes a Floyd Triangle of letter.
   * Here's an example for rows = 5
   *
   * a
   * b c
   * d e f
   * g h i j
   *
   * Adapted from http://www.programmingsimplified.com/c-program-print-floyd-triangle
   *
   * @param  {number} rows
   * @return {string}
   */
  public floydTriangle(rows: number) {
    let currentLetter = TriangleService.startOfAlphabet;
    let resultString = '';

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j <= i; j++) {
        resultString += String.fromCharCode(currentLetter) + ' ';
        currentLetter++;
      }
      resultString += '\n\r';
    }

    return resultString;
  }

  /**
   * Computes a Even Floyd Triangle of letter.
   * Here's an example for rows = 7
   * 	     a
   *      b c
   *     d e f
   *    g h i j
   *   k l m n o
   *  p q r s t u
   * v w x y z { |
   *
   * @param  {number} rows
   * @return {string}
   */
  public evenFloydTriangle(rows: number): string {
    let currentLetter = TriangleService.startOfAlphabet;
    let resultString = '';

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < rows - i - 2; j++) {
        resultString += ' ';
      }

      for (let j = 0; j <= i; j++) {
        resultString += String.fromCharCode(currentLetter) + ' ';
        currentLetter++;
      }

      resultString += '\n\r';
    }

    return resultString;
  }

  /**
   * Computes Pascal's Triangle.
   * Here's a centered example for rows = 5
   *
   *         1
   *       1   1
   *     1   2   1
   *   1   3   3   1
   * 1   4   6   4   1
   *
   * @param  {number} rows
   * @return {string}
   */
  public pascalsTriangle(rows: number): string {
    const rowCount = isFinite(rows) ? Math.max(0, Math.floor(rows)) : 0;
    const triangleRows: number[][] = [];

    if (rowCount === 0) {
      return '';
    }

    triangleRows.push([1]);
    for (let rowIndex = 1; rowIndex < rowCount; rowIndex++) {
      const previousRow = triangleRows[rowIndex - 1];
      const currentRow = [1];

      for (let columnIndex = 1; columnIndex < previousRow.length; columnIndex++) {
        currentRow.push(previousRow[columnIndex - 1] + previousRow[columnIndex]);
      }

      currentRow.push(1);
      triangleRows.push(currentRow);
    }

    let maxDigits = 1;
    for (const row of triangleRows) {
      for (const value of row) {
        maxDigits = Math.max(maxDigits, String(value).length);
      }
    }

    let cellWidth = maxDigits + 2;
    if (cellWidth % 2 !== 0) {
      cellWidth++;
    }

    let resultString = '';
    for (const row of triangleRows) {
      const leadingSpaces = ((rowCount - row.length) * cellWidth) / 2;
      resultString += new Array(leadingSpaces + 1).join(' ');

      for (const value of row) {
        const valueString = String(value);
        const padding = cellWidth - valueString.length;
        const leftPadding = Math.floor(padding / 2);
        const rightPadding = padding - leftPadding;

        resultString +=
          new Array(leftPadding + 1).join(' ') +
          valueString +
          new Array(rightPadding + 1).join(' ');
      }

      resultString += '\n\r';
    }

    return resultString;
  }
}
