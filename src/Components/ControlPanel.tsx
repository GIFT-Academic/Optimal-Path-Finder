interface Props {
  nodes: string[];
  start: string;
  end: string;
  setStart: (v: string) => void;
  setEnd: (v: string) => void;
  run: (algo: "BFS" | "DFS" | "UCS") => void;
  reset: () => void;
}

export function ControlPanel({
  nodes,
  start,
  end,
  setStart,
  setEnd,
  run,
  reset,
}: Props) {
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
      </div>
    </div>
  );
}
