interface Props {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  weight: number;
  active: boolean;
}

export function Edge({ x1, y1, x2, y2, weight, active }: Props) {
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={active ? "#ffd166" : "#666"}
        strokeWidth={active ? 4 : 1}
      />
      <text
        x={(x1 + x2) / 2}
        y={(y1 + y2) / 2 - 4}
        fontSize={10}
        fill="#aaa"
      >
        {weight}
      </text>
    </g>
  );
}
