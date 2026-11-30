import { FibonacciService } from './fibonacci.service';

describe('FibonacciService', () => {
  let service: FibonacciService;

  beforeEach(() => {
    service = new FibonacciService();
  });

  it('returns Fibonacci terms starting with zero', () => {
    expect(service.fibonacciOrder(0)).toBe('');
    expect(service.fibonacciOrder(1)).toBe('0');
    expect(service.fibonacciOrder(2)).toBe('0 1');
    expect(service.fibonacciOrder(7)).toBe('0 1 1 2 3 5 8');
  });

  it('floors fractional counts', () => {
    expect(service.fibonacciOrder(4.8)).toBe('0 1 1 2');
  });

  it.each([-1, NaN, -Infinity])('returns an empty sequence for count %s', (amount) => {
    expect(service.fibonacciOrder(amount)).toBe('');
  });

  it('caps the sequence at 1000 terms', () => {
    const terms = service.fibonacciOrder(1001).split(' ');

    expect(terms).toHaveLength(1000);
    expect(terms.slice(0, 7)).toEqual(['0', '1', '1', '2', '3', '5', '8']);
    expect(service.fibonacciOrder(Infinity).split(' ')).toHaveLength(1000);
  });
});
