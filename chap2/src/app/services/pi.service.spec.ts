import { PiService } from './pi.service';

describe('PiService', () => {
  let service: PiService;

  beforeEach(() => {
    service = new PiService();
  });

  it('returns pi with the requested number of decimal places', () => {
    expect(service.piNumber(0)).toBe('3');
    expect(service.piNumber(1)).toBe('3.1');
    expect(service.piNumber(2)).toBe('3.14');
    expect(service.piNumber(4)).toBe('3.1415');
  });

  it('floors fractional precision', () => {
    expect(service.piNumber(3.9)).toBe('3.141');
  });

  it.each([-2, NaN, Infinity, -Infinity])(
    'returns the integer part of pi for invalid precision %s',
    (amount) => {
      expect(service.piNumber(amount)).toBe('3');
    },
  );

  it('caps precision at 1000 decimal places', () => {
    const result = service.piNumber(1001);

    expect(result).toHaveLength(1002);
    expect(result.slice(0, 12)).toBe('3.1415926535');
    expect(result).toBe(service.piNumber(1000));
  });
});
