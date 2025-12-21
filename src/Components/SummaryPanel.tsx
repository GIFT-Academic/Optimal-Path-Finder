interface Props {
  algo: string;
  cost: number;
  steps: number;
  path: string[];
}

export function SummaryPanel({ algo, cost, steps, path }: Props) {
  return (
    <div className="panel">
      <h3>Execution Summary</h3>
      <div className="metric">Algorithm <span>{algo || "--"}</span></div>
      <div className="metric">Cost <span>{cost}</span></div>
      <div className="metric">Steps <span>{steps}</span></div>
      <div style={{ fontSize: "0.8em" }}>Path</div>
      <div>{path.length ? path.join(" → ") : "None"}</div>
    </div>
  );
}
