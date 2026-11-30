import { Injectable } from '@angular/core';

export interface WeightedEdge {
  target: string;
  weight: number;
}

export interface ShortestPaths {
  distances: Map<string, number>;
  previous: Map<string, string | null>;
}

export type WeightedGraph = Record<string, WeightedEdge[]>;

@Injectable()
export class DijkstraService {
  /**
   * Calculates the shortest paths from the start node to all other nodes in the graph using Dijkstra's algorithm.
   * @param graph The weighted graph represented as an adjacency list.
   * @param startNode The starting node for calculating shortest paths.
   * @returns An object containing the distances and previous nodes for the shortest paths.
   */
  public shortestPaths(graph: WeightedGraph, startNode: string): ShortestPaths {
    const nodes = new Set<string>(Object.keys(graph));

    for (const edges of Object.values(graph)) {
      for (const edge of edges) {
        if (!Number.isFinite(edge.weight) || edge.weight < 0) {
          throw new RangeError('Edge weights must be finite and nonnegative.');
        }
        nodes.add(edge.target);
      }
    }

    if (!nodes.has(startNode)) {
      throw new RangeError(`Start node '${startNode}' is not in the graph.`);
    }

    const distances = new Map<string, number>();
    const previous = new Map<string, string | null>();
    const unvisited = new Set(nodes);

    for (const node of Array.from(nodes)) {
      distances.set(node, Infinity);
      previous.set(node, null);
    }
    distances.set(startNode, 0);

    while (unvisited.size > 0) {
      let current: string | null = null;
      let shortestDistance = Infinity;

      for (const node of Array.from(unvisited)) {
        const distance = distances.get(node)!;
        if (distance < shortestDistance) {
          shortestDistance = distance;
          current = node;
        }
      }

      // Remaining nodes are unreachable from the start node.
      if (current === null) {
        break;
      }

      unvisited.delete(current);

      for (const edge of graph[current] || []) {
        if (!unvisited.has(edge.target)) {
          continue;
        }

        const candidateDistance = shortestDistance + edge.weight;
        if (candidateDistance < distances.get(edge.target)!) {
          distances.set(edge.target, candidateDistance);
          previous.set(edge.target, current);
        }
      }
    }

    return { distances, previous };
  }

  public shortestPath(graph: WeightedGraph, startNode: string, destination: string): string[] {
    const { distances, previous } = this.shortestPaths(graph, startNode);

    if (!distances.has(destination) || distances.get(destination) === Infinity) {
      return [];
    }

    const path: string[] = [];
    let current: string | null = destination;

    while (current !== null) {
      path.unshift(current);
      const previousNode = previous.get(current);
      current = previousNode === undefined ? null : previousNode;
    }

    return path;
  }
}
