import { TemperatureConversionService } from './temperature-conversion.service';

describe('TemperatureConversionService', () => {
  let service: TemperatureConversionService;

  beforeEach(() => {
    service = new TemperatureConversionService();
  });

  it('converts between Celsius and Fahrenheit, including their common crossing point', () => {
    expect(service.celsiusToFahrenheit(0)).toBe(32);
    expect(service.fahrenheitToCelsius(32)).toBe(0);
    expect(service.celsiusToFahrenheit(-40)).toBe(-40);
    expect(service.fahrenheitToCelsius(-40)).toBe(-40);
  });

  it('converts between Celsius and Kelvin', () => {
    expect(service.celsiusToKelvin(0)).toBe(273.15);
    expect(service.kelvinToCelsius(273.15)).toBe(0);
    expect(service.kelvinToCelsius(0)).toBe(-273.15);
  });

  it('converts between Fahrenheit and Kelvin', () => {
    expect(service.fahrenheitToKelvin(32)).toBe(273.15);
    expect(service.kelvinToFahrenheit(273.15)).toBe(32);
    expect(service.kelvinToFahrenheit(373.15)).toBeCloseTo(212, 10);
  });

  it('round-trips representative temperatures', () => {
    const celsius = 21.5;
    const fahrenheit = service.celsiusToFahrenheit(celsius);
    const kelvin = service.celsiusToKelvin(celsius);

    expect(service.fahrenheitToCelsius(fahrenheit)).toBeCloseTo(celsius, 10);
    expect(service.kelvinToCelsius(kelvin)).toBeCloseTo(celsius, 10);
    expect(service.kelvinToFahrenheit(kelvin)).toBeCloseTo(fahrenheit, 10);
  });

  it('propagates non-finite values', () => {
    const conversions: Array<(value: number) => number> = [
      service.celsiusToFahrenheit,
      service.fahrenheitToCelsius,
      service.celsiusToKelvin,
      service.kelvinToCelsius,
      service.fahrenheitToKelvin,
      service.kelvinToFahrenheit,
    ];

    for (const convert of conversions) {
      expect(convert.call(service, NaN)).toBeNaN();
      expect(convert.call(service, Infinity)).toBe(Infinity);
      expect(convert.call(service, -Infinity)).toBe(-Infinity);
    }
  });
});
