import { network } from "../Data/Network";
import { Node } from "./Node";
import { Edge } from "./Edge";

interface Props {
  path: string[];
  visited: string[];
}

const getNodeRadius = (label: string) => {
  const MIN_RADIUS = 22;
  const CHAR_WIDTH = 4.2;

  return Math.max(MIN_RADIUS, label.length * CHAR_WIDTH);
};

export function GraphView({ path, visited }: Props) {
  const visitedSet = new Set(visited);

  return (
    <svg width="100%" height="100%" viewBox="0 0 800 560">
      {Object.entries(network.edges).map(([from, targets]) =>
        Object.entries(targets).map(([to, weight]) => {
          if (from > to) return null;
          const active =
            path.includes(from) &&
            path.includes(to) &&
            Math.abs(path.indexOf(from) - path.indexOf(to)) === 1;

          return (
            <Edge
              key={`${from}-${to}`}
              x1={network.nodes[from].x}
              y1={network.nodes[from].y}
              x2={network.nodes[to].x}
              y2={network.nodes[to].y}
              weight={weight}
              active={active}
            />
          );
        })
      )}

      {Object.entries(network.nodes).map(([id, pos]) => (
        <Node
          key={id}
          id={id}
          x={pos.x}
          y={pos.y}
          r={getNodeRadius(id)}
          active={path.includes(id)}
          visited={visitedSet.has(id)}
        />
      ))}
    </svg>
  );
}
