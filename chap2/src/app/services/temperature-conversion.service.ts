import { Injectable } from '@angular/core';

@Injectable()
export class TemperatureConversionService {
  public celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9) / 5 + 32;
  }

  public fahrenheitToCelsius(fahrenheit: number): number {
    return ((fahrenheit - 32) * 5) / 9;
  }

  public celsiusToKelvin(celsius: number): number {
    return celsius + 273.15;
  }

  public kelvinToCelsius(kelvin: number): number {
    return kelvin - 273.15;
  }

  public fahrenheitToKelvin(fahrenheit: number): number {
    return ((fahrenheit - 32) * 5) / 9 + 273.15;
  }

  public kelvinToFahrenheit(kelvin: number): number {
    return ((kelvin - 273.15) * 9) / 5 + 32;
  }
}
