import { TriangleService } from './triangle.service';

describe('TriangleService', () => {
  let service: TriangleService;

  beforeEach(() => {
    service = new TriangleService();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate a Floyd triangle', () => {
    expect(service.floydTriangle(3)).toBe('a \n\rb c \n\rd e f \n\r');
  });

  it('should generate a left-padded even Floyd triangle', () => {
    expect(service.evenFloydTriangle(3)).toBe(' a \n\rb c \n\rd e f \n\r');
  });

  it('returns an empty string for zero or negative row counts', () => {
    expect(service.floydTriangle(0)).toBe('');
    expect(service.floydTriangle(-2)).toBe('');
    expect(service.evenFloydTriangle(0)).toBe('');
    expect(service.evenFloydTriangle(-2)).toBe('');
  });

  it('treats a fractional Floyd row count as the next whole iteration count', () => {
    expect(service.floydTriangle(2.5)).toBe('a \n\rb c \n\rd e f \n\r');
  });

  it('generates the expected Pascal coefficients', () => {
    const result = service.pascalsTriangle(4);

    expect(result.split('\n\r').filter(Boolean)).toHaveLength(4);
    expect(result.match(/\d+/g)?.map(Number)).toEqual([1, 1, 1, 1, 2, 1, 1, 3, 3, 1]);
  });

  it('returns an empty Pascal triangle for zero, negative, or non-finite rows', () => {
    expect(service.pascalsTriangle(0)).toBe('');
    expect(service.pascalsTriangle(-2)).toBe('');
    expect(service.pascalsTriangle(NaN)).toBe('');
    expect(service.pascalsTriangle(Infinity)).toBe('');
  });

  it('floors fractional Pascal row counts', () => {
    expect(service.pascalsTriangle(3.9).match(/\d+/g)?.map(Number)).toEqual([1, 1, 1, 1, 2, 1]);
  });
});
