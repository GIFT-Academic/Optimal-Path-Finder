import { useState } from "react";
import { network } from "./Data/Network";
import { bfs } from "./Algorithms/bfs";
import { dfs } from "./Algorithms/dfs";
import { ucs } from "./Algorithms/ucs";
import { ControlPanel } from "./Components/ControlPanel";
import { GraphView } from "./Components/GraphView";
import { SummaryPanel } from "./Components/SummaryPanel";

export default function App() {
  const [nodes, setNodes] = useState(Object.keys(network.nodes));
  const [start, setStart] = useState(nodes[0]);
  const [end, setEnd] = useState(nodes[nodes.length - 1]);
  const [path, setPath] = useState<string[]>([]);
  const [visited, setVisited] = useState<string[]>([]);
  const [algo, setAlgo] = useState("");
  const [cost, setCost] = useState(0);

const handleAddNode = (
  id: string,
  connections: { to: string; weight: number }[]
) => {
  if (network.nodes[id]) return alert("Node already exists!");

  // Compute a small offset beyond current graph bounds
  const OFFSET = 50; // just a bit outside
  const nodesArray = Object.values(network.nodes);
  
  // Find current max X and Y
  const maxX = nodesArray.length ? Math.max(...nodesArray.map(n => n.x)) : 0;
  const maxY = nodesArray.length ? Math.max(...nodesArray.map(n => n.y)) : 0;

  network.nodes[id] = {
    x: maxX + OFFSET,
    y: maxY + OFFSET,
  };

  // Initialize edges object
  network.edges[id] = {};

  // Connect new node to selected existing nodes
  for (const conn of connections) {
    if (!network.nodes[conn.to]) continue;
    network.edges[id][conn.to] = conn.weight;
    network.edges[conn.to][id] = conn.weight; // undirected
  }

  // Update node list
  setNodes(Object.keys(network.nodes));
};





  function run(type: "BFS" | "DFS" | "UCS") {
    const result =
      type === "BFS"
        ? bfs(network, start, end)
        : type === "DFS"
        ? dfs(network, start, end)
        : ucs(network, start, end);

    if (!result) return;

    setAlgo(type);
    setPath(result.path);
    setVisited(result.visitedOrder);
    setCost(result.cost);
  }

  function reset() {
    setPath([]);
    setVisited([]);
    setAlgo("");
    setCost(0);
  }

  return (
    <div className="workspace">
      <ControlPanel
        nodes={nodes}
        start={start}
        end={end}
        setStart={setStart}
        setEnd={setEnd}
        run={run}
        reset={reset}
        onAddNode={handleAddNode}
      />

      <GraphView path={path} visited={visited} />

      <SummaryPanel
        algo={algo}
        cost={cost}
        steps={visited.length}
        path={path}
      />
    </div>
  );
}
