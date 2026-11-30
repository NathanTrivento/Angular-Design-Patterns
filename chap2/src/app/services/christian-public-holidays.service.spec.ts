import { ChristianPublicHolidaysService } from './christian-public-holidays.service';

describe('ChristianPublicHolidaysService', () => {
  let service: ChristianPublicHolidaysService;

  beforeEach(() => {
    service = new ChristianPublicHolidaysService();
  });

  it.each([
    [2024, '2024-03-31'],
    [2025, '2025-04-20'],
    [2026, '2026-04-05'],
  ])('calculates Gregorian Easter for %i', (year, expectedDate) => {
    expect(service.easterDate(year).toISOString().slice(0, 10)).toBe(expectedDate);
  });

  it('calculates Pentecost 49 days after Easter without mutating the Easter date', () => {
    expect(service.pentecostDate(2024).toISOString().slice(0, 10)).toBe('2024-05-19');
    expect(service.easterDate(2024).toISOString().slice(0, 10)).toBe('2024-03-31');
  });

  it('returns Christmas on December 25 in UTC', () => {
    expect(service.christmasDate(2024).toISOString()).toBe('2024-12-25T00:00:00.000Z');
  });

  it('converts Julian Easter and Christmas to Gregorian dates', () => {
    expect(service.julianEasterDate(2024).toISOString().slice(0, 10)).toBe('2024-05-05');
    expect(service.julianChristmasDate(2024).toISOString().slice(0, 10)).toBe('2025-01-07');
  });

  it.each([1582, 0, -1, 2024.5, NaN, Infinity])('rejects invalid Gregorian year %s', (year) => {
    expect(() => service.easterDate(year)).toThrow(RangeError);
    expect(() => service.christmasDate(year)).toThrow(RangeError);
  });

  it.each([0, -1, 10000, 2024.5, NaN, Infinity])('rejects invalid Julian year %s', (year) => {
    expect(() => service.julianEasterDate(year)).toThrow(RangeError);
    expect(() => service.julianChristmasDate(year)).toThrow(RangeError);
  });
});
