import { useState } from "react";
import { AddNodeModal } from "./AddNodeModal";

interface Props {
  nodes: string[];
  start: string;
  end: string;
  setStart: (v: string) => void;
  setEnd: (v: string) => void;
  run: (algo: "BFS" | "DFS" | "UCS") => void;
  reset: () => void;
  onAddNode: (id: string, connections: { to: string; weight: number }[]) => void;
}

export function ControlPanel({
  nodes,
  start,
  end,
  setStart,
  setEnd,
  run,
  reset,
  onAddNode,
}: Props) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <div className="panel">
      <label>Start Node</label>
      <select value={start} onChange={(e) => setStart(e.target.value)}>
        {nodes.map((n) => (
          <option key={n}>{n}</option>
        ))}
      </select>

      <label>End Node</label>
      <select value={end} onChange={(e) => setEnd(e.target.value)}>
        {nodes.map((n) => (
          <option key={n}>{n}</option>
        ))}
      </select>

      <div className="button-grid">
        <button onClick={() => run("BFS")}>BFS</button>
        <button onClick={() => run("DFS")}>DFS</button>
        <button onClick={() => run("UCS")}>UCS</button>
        <button onClick={reset}>Clear</button>
        <button onClick={() => setModalVisible(true)}>Add Node</button>
      </div>

      <AddNodeModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAddNode={onAddNode}
      />
    </div>
  );
}
