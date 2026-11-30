import { Injectable } from '@angular/core';

@Injectable()
export class ChristianPublicHolidaysService {
  /**
   * Calculates the Gregorian Easter Sunday date for the specified year.
   * Uses the Meeus/Jones/Butcher algorithm for the Gregorian computus.
   * @param year The year for which to calculate Easter (1583 or later).
   * @returns The date of Easter Sunday at midnight UTC.
   * @throws {RangeError} If year is not an integer or is less than 1583.
   */
  public easterDate(year: number): Date {
    this.validateYear(year);

    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;

    return new Date(Date.UTC(year, month - 1, day));
  }

  /**
   * Calculates the date of Pentecost Sunday for the specified year.
   * @param year The year for which to calculate Pentecost (1583 or later).
   * @returns The date of Pentecost Sunday at midnight UTC.
   */
  public pentecostDate(year: number): Date {
    const pentecost = this.easterDate(year);
    pentecost.setUTCDate(pentecost.getUTCDate() + 49);
    return pentecost;
  }

  /**
   * Calculates the date of Christmas for the specified year.
   * @param year The year for which to calculate Christmas (1583 or later).
   * @returns The date of Christmas at midnight UTC.
   */
  public christmasDate(year: number): Date {
    this.validateYear(year);
    return new Date(Date.UTC(year, 11, 25));
  }

  /**
   * Calculates Orthodox Easter Sunday from the Julian calendar computus
   * and converts the resulting date to the Gregorian calendar.
   * @param year The Julian calendar year (1 through 9999).
   * @returns Easter Sunday at midnight UTC as a Gregorian date.
   * @throws {RangeError} If year is not an integer between 1 and 9999.
   */
  public julianEasterDate(year: number): Date {
    this.validateJulianYear(year);

    const a = year % 4;
    const b = year % 7;
    const c = year % 19;
    const d = (19 * c + 15) % 30;
    const e = (2 * a + 4 * b - d + 34) % 7;
    const value = d + e + 114;
    const month = Math.floor(value / 31);
    const day = (value % 31) + 1;

    return this.julianDateToGregorian(year, month, day);
  }

  /**
   * Calculates the date of Orthodox Christmas for the specified Julian year.
   * @param year The Julian calendar year (1 through 9999).
   * @returns The date of Orthodox Christmas at midnight UTC as a Gregorian date.
   */
  public julianChristmasDate(year: number): Date {
    this.validateJulianYear(year);
    return this.julianDateToGregorian(year, 12, 25);
  }

  private validateJulianYear(year: number): void {
    if (!Number.isInteger(year) || year < 1 || year > 9999) {
      throw new RangeError('Julian year must be an integer between 1 and 9999.');
    }
  }

  private julianDateToGregorian(year: number, month: number, day: number): Date {
    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    const julianDay = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;

    const g = julianDay + 32044;
    const century = Math.floor((4 * g + 3) / 146097);
    const c = g - Math.floor((146097 * century) / 4);
    const yearOfCentury = Math.floor((4 * c + 3) / 1461);
    const d = c - Math.floor((1461 * yearOfCentury) / 4);
    const monthIndex = Math.floor((5 * d + 2) / 153);
    const gregorianDay = d - Math.floor((153 * monthIndex + 2) / 5) + 1;
    const gregorianMonth = monthIndex + 3 - 12 * Math.floor(monthIndex / 10);
    const gregorianYear = 100 * century + yearOfCentury - 4800 + Math.floor(monthIndex / 10);

    const result = new Date(0);
    result.setUTCFullYear(gregorianYear, gregorianMonth - 1, gregorianDay);
    result.setUTCHours(0, 0, 0, 0);
    return result;
  }

  private validateYear(year: number): void {
    if (!Number.isInteger(year) || year < 1583) {
      throw new RangeError('Year must be an integer greater than or equal to 1583.');
    }
  }
}
