import { Injectable } from '@angular/core';

@Injectable()
export class UnitConversionService {
  // Volume: 1 cubic foot = 28.316846592 liters.
  public litersToCubicFeet(liters: number): number {
    return liters / 28.316846592;
  }

  public cubicFeetToLiters(cubicFeet: number): number {
    return cubicFeet * 28.316846592;
  }

  // US liquid gallons: 1 US gallon = 3.785411784 liters.
  public litersToUsGallons(liters: number): number {
    return liters / 3.785411784;
  }

  public usGallonsToLiters(gallons: number): number {
    return gallons * 3.785411784;
  }

  // Imperial gallons: 1 Imperial gallon = 4.54609 liters.
  public litersToImperialGallons(liters: number): number {
    return liters / 4.54609;
  }

  public imperialGallonsToLiters(gallons: number): number {
    return gallons * 4.54609;
  }

  // Length: 1 yard = 0.9144 meters.
  public yardsToMeters(yards: number): number {
    return yards * 0.9144;
  }

  public metersToYards(meters: number): number {
    return meters / 0.9144;
  }

  // Speed: 1 mile per hour = 1.609344 kilometers per hour.
  public milesPerHourToKilometersPerHour(mph: number): number {
    return mph * 1.609344;
  }

  public kilometersPerHourToMilesPerHour(kph: number): number {
    return kph / 1.609344;
  }

  // Pressure: 1 bar = 14.503773773 PSI.
  public barsToPsi(bars: number): number {
    return bars * 14.503773773;
  }

  public psiToBars(psi: number): number {
    return psi / 14.503773773;
  }
}
