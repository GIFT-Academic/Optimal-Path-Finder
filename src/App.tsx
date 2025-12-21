import { useState } from "react";
import { network } from "./Data/Network";
import { bfs } from "./Algorithms/bfs";
import { dfs } from "./Algorithms/dfs";
import { ucs } from "./Algorithms/ucs";
import { ControlPanel } from "./Components/ControlPanel";
import { GraphView } from "./Components/GraphView";
import { SummaryPanel } from "./Components/SummaryPanel";

export default function App() {
  const nodes = Object.keys(network.nodes);

  const [start, setStart] = useState(nodes[0]);
  const [end, setEnd] = useState(nodes[nodes.length - 1]);
  const [path, setPath] = useState<string[]>([]);
  const [visited, setVisited] = useState<string[]>([]);
  const [algo, setAlgo] = useState("");
  const [cost, setCost] = useState(0);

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
