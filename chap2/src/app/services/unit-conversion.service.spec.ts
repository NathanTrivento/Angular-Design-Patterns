import { UnitConversionService } from './unit-conversion.service';

describe('UnitConversionService', () => {
  let service: UnitConversionService;

  beforeEach(() => {
    service = new UnitConversionService();
  });

  it('converts liters, cubic feet, and US gallons', () => {
    expect(service.litersToCubicFeet(28.316846592)).toBeCloseTo(1, 10);
    expect(service.cubicFeetToLiters(1)).toBeCloseTo(28.316846592, 10);
    expect(service.litersToUsGallons(3.785411784)).toBeCloseTo(1, 10);
    expect(service.usGallonsToLiters(1)).toBeCloseTo(3.785411784, 10);
  });

  it('converts liters and Imperial gallons', () => {
    expect(service.litersToImperialGallons(4.54609)).toBeCloseTo(1, 10);
    expect(service.imperialGallonsToLiters(1)).toBeCloseTo(4.54609, 10);
  });

  it('converts yards and meters', () => {
    expect(service.yardsToMeters(1)).toBeCloseTo(0.9144, 10);
    expect(service.metersToYards(0.9144)).toBeCloseTo(1, 10);
  });

  it('converts miles per hour and kilometers per hour', () => {
    expect(service.milesPerHourToKilometersPerHour(1)).toBeCloseTo(1.609344, 10);
    expect(service.kilometersPerHourToMilesPerHour(1.609344)).toBeCloseTo(1, 10);
  });

  it('converts bars and PSI', () => {
    expect(service.barsToPsi(1)).toBeCloseTo(14.503773773, 10);
    expect(service.psiToBars(14.503773773)).toBeCloseTo(1, 10);
  });

  it('preserves zero and negative values through conversion pairs', () => {
    expect(service.litersToCubicFeet(0)).toBe(0);
    expect(service.litersToUsGallons(-3.785411784)).toBeCloseTo(-1, 10);
    expect(service.yardsToMeters(-1)).toBeCloseTo(-0.9144, 10);
    expect(service.kilometersPerHourToMilesPerHour(0)).toBe(0);
  });

  it('propagates NaN and signed infinities', () => {
    const conversions: Array<(value: number) => number> = [
      service.litersToCubicFeet,
      service.cubicFeetToLiters,
      service.litersToUsGallons,
      service.usGallonsToLiters,
      service.litersToImperialGallons,
      service.imperialGallonsToLiters,
      service.yardsToMeters,
      service.metersToYards,
      service.milesPerHourToKilometersPerHour,
      service.kilometersPerHourToMilesPerHour,
      service.barsToPsi,
      service.psiToBars,
    ];

    for (const convert of conversions) {
      expect(convert.call(service, NaN)).toBeNaN();
      expect(convert.call(service, Infinity)).toBe(Infinity);
      expect(convert.call(service, -Infinity)).toBe(-Infinity);
    }
  });
});
