import { DijkstraService, WeightedGraph } from './dijkstra.service';

describe('DijkstraService', () => {
  let service: DijkstraService;

  beforeEach(() => {
    service = new DijkstraService();
  });

  it('finds shortest distances and predecessors across competing routes', () => {
    const graph: WeightedGraph = {
      A: [
        { target: 'B', weight: 4 },
        { target: 'C', weight: 1 },
      ],
      B: [{ target: 'D', weight: 1 }],
      C: [
        { target: 'B', weight: 2 },
        { target: 'D', weight: 5 },
      ],
      D: [],
    };

    const result = service.shortestPaths(graph, 'A');

    expect(result.distances).toEqual(
      new Map([
        ['A', 0],
        ['B', 3],
        ['C', 1],
        ['D', 4],
      ]),
    );
    expect(result.previous).toEqual(
      new Map([
        ['A', null],
        ['B', 'C'],
        ['C', 'A'],
        ['D', 'B'],
      ]),
    );
  });

  it('includes implicit destination nodes and marks unreachable nodes', () => {
    const result = service.shortestPaths(
      {
        start: [{ target: 'leaf', weight: 0 }],
        isolated: [],
      },
      'start',
    );

    expect(result.distances.get('leaf')).toBe(0);
    expect(result.distances.get('isolated')).toBe(Infinity);
    expect(result.previous.get('leaf')).toBe('start');
    expect(result.previous.get('isolated')).toBeNull();
  });

  it('returns paths for reachable, same-node, and unreachable destinations', () => {
    const graph: WeightedGraph = {
      start: [{ target: 'next', weight: 2 }],
      next: [],
      isolated: [],
    };

    expect(service.shortestPath(graph, 'start', 'next')).toEqual(['start', 'next']);
    expect(service.shortestPath(graph, 'start', 'start')).toEqual(['start']);
    expect(service.shortestPath(graph, 'start', 'isolated')).toEqual([]);
    expect(service.shortestPath(graph, 'start', 'missing')).toEqual([]);
  });

  it('handles zero-weight edges and empty node names', () => {
    const graph: WeightedGraph = {
      '': [{ target: 'A', weight: 0 }],
      A: [{ target: 'B', weight: 0 }],
      B: [],
    };

    expect(service.shortestPath(graph, '', 'B')).toEqual(['', 'A', 'B']);
    expect(service.shortestPaths(graph, '').distances.get('B')).toBe(0);
  });

  it('rejects a start node not represented in the graph', () => {
    expect(() => service.shortestPaths({ A: [] }, 'missing')).toThrow(RangeError);
  });

  it.each([-1, NaN, Infinity, -Infinity])('rejects invalid edge weight %s', (weight) => {
    expect(() =>
      service.shortestPaths(
        {
          A: [{ target: 'B', weight }],
        },
        'A',
      ),
    ).toThrow(RangeError);
  });
});
