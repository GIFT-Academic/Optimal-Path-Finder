import type { Network } from "../Data/Network";
import type { SearchResult } from "./types";

export function ucs(
  network: Network,
  start: string,
  end: string
): SearchResult | null {
  const pq = [{ node: start, cost: 0 }];
  const parent: Record<string, string | null> = {};
  const best: Record<string, number> = {};
  const visitedOrder: string[] = [];

  parent[start] = null;
  best[start] = 0;

  while (pq.length) {
    pq.sort((a, b) => a.cost - b.cost);
    const { node, cost } = pq.shift()!;
    visitedOrder.push(node);

    if (node === end) break;

    for (const neighbor in network.edges[node]) {
      const newCost = cost + network.edges[node][neighbor];
      if (best[neighbor] === undefined || newCost < best[neighbor]) {
        best[neighbor] = newCost;
        parent[neighbor] = node;
        pq.push({ node: neighbor, cost: newCost });
      }
    }
  }

  if (best[end] === undefined) return null;

  const path: string[] = [];
  let cur: string | null = end;
  while (cur) {
    path.unshift(cur);
    cur = parent[cur];
  }

  return { visitedOrder, path, cost: best[end] };
}
