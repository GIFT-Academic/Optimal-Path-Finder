import { useState } from "react";
import { network } from "../Data/Network";

interface Props {
  visible: boolean;
  onClose: () => void;
  onAddNode: (id: string, connections: { to: string; weight: number }[]) => void;
}

export function AddNodeModal({ visible, onClose, onAddNode }: Props) {
  const [id, setId] = useState("");
  const [connections, setConnections] = useState<{ to: string; weight: number }[]>([]);

  if (!visible) return null;

  const handleAddConnection = () => {
    setConnections([...connections, { to: "", weight: 0 }]);
  };

  const updateConnection = (index: number, key: "to" | "weight", value: string | number) => {
    const newConns = [...connections];
    if (key === "weight") newConns[index].weight = Number(value);
    else newConns[index].to = String(value);
    setConnections(newConns);
  };

  const handleAddNode = () => {
    if (!id.trim()) return alert("Node ID is required");
    for (const conn of connections) {
      if (!conn.to || conn.weight <= 0) return alert("All connections must have a target node and positive weight");
    }
    onAddNode(id.trim(), connections);
    setId("");
    setConnections([]);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add New Node</h3>
        <label>
          New Node:
          <input value={id} onChange={(e) => setId(e.target.value)} />
        </label>

        <div className="connections">
          <h4>Connections</h4>
          {connections.map((conn, i) => (
            <div key={i} className="connection-row">
              <select
                value={conn.to}
                onChange={(e) => updateConnection(i, "to", e.target.value)}
              >
                <option value="">Select node</option>
                {Object.keys(network.nodes).map((node) => (
                  <option key={node}>{node}</option>
                ))}
              </select>
              <input
                type="number"
                value={conn.weight}
                onChange={(e) => updateConnection(i, "weight", e.target.value)}
                placeholder="Weight"
              />
            </div>
          ))}
          <button className="add-connection-btn" onClick={handleAddConnection}>
            + Add Connection
          </button>
        </div>

        <div className="modal-actions">
          <button onClick={handleAddNode}>Add Node</button>
          <button onClick={onClose} className="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
  );
}
