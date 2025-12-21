import type { Network } from "../Data/Network";
import type { SearchResult } from "./types";

export function dfs(
  network: Network,
  start: string,
  end: string
): SearchResult | null {
  const stack = [start];
  const visited = new Set<string>();
  const parent: Record<string, string | null> = {};
  const visitedOrder: string[] = [];

  parent[start] = null;

  while (stack.length) {
    const current = stack.pop()!;
    if (visited.has(current)) continue;

    visited.add(current);
    visitedOrder.push(current);

    if (current === end) break;

    for (const neighbor in network.edges[current]) {
      if (!visited.has(neighbor)) {
        parent[neighbor] = current;
        stack.push(neighbor);
      }
    }
  }

  if (!visited.has(end)) return null;

  const path: string[] = [];
  let cur: string | null = end;
  while (cur) {
    path.unshift(cur);
    cur = parent[cur];
  }

  const cost = path.reduce(
    (sum, node, i) =>
      i < path.length - 1
        ? sum + network.edges[node][path[i + 1]]
        : sum,
    0
  );

  return { visitedOrder, path, cost };
}
