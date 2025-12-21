import { useState } from "react";

interface Props {
  onAddNode: (name: string, x: number, y: number) => void;
}

export default function AddNodePanel({ onAddNode }: Props) {
  const [name, setName] = useState("");
  const [x, setX] = useState(300);
  const [y, setY] = useState(300);

  return (
    <div className="panel">
      <h3>Add New Node</h3>

      <input
        placeholder="Node name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        value={x}
        onChange={(e) => setX(+e.target.value)}
      />

      <input
        type="number"
        value={y}
        onChange={(e) => setY(+e.target.value)}
      />

      <button
        onClick={() => {
          if (!name.trim()) return;
          onAddNode(name.trim(), x, y);
          setName("");
        }}
      >
        Add Node
      </button>
    </div>
  );
}
