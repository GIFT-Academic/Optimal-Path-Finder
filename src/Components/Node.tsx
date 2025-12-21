interface Props {
  id: string;
  x: number;
  y: number;
  r:number
  active: boolean;
  visited: boolean;
}

export function Node({ id, x, y, r, active, visited }: Props) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={active ? "#91ff66ff" : visited ? "#1a4f5eff" : "#ff4d4dff"}
        stroke="#111"
        strokeWidth={2}
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={12}
        fill="#111"
        fontWeight="bold"
        pointerEvents="none"
      >
        {id}
      </text>
    </g>
  );
}
