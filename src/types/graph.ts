export interface GraphNode {
  x: number;
  y: number;
}

export interface Graph {
  nodes: Record<string, GraphNode>;
  edges: Record<string, Record<string, number>>;
}
