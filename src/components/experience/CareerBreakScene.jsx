import React from 'react';
import { FaBolt } from 'react-icons/fa';
import { useScene, STATUS_COLOR } from './scene';
import { SceneLayer } from './SceneParts';

// Health recovery & upskilling: energy recharging alongside a BFS traversal of a binary tree (DSA study),
// ending with the Adobe interview cleared.
const NODES = [
  [110, 20], [55, 70], [165, 70], [28, 125], [82, 125], [138, 125], [192, 125],
];
const EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
const CHARGE_TICKS = 10;
const TOTAL_TICKS = 16;

const CareerBreakScene = () => {
  const { ref, running, tick } = useScene(TOTAL_TICKS, 700);
  const charge = Math.min(tick / CHARGE_TICKS, 1);
  const chargeColor = charge < 0.35 ? '#ef4444' : charge < 0.75 ? '#f59e0b' : STATUS_COLOR.success;
  const visited = tick; // BFS order == array order

  return (
    <SceneLayer sceneRef={ref} running={running}>
      <div className="absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-10">
        <div className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 220 150" className="w-48 h-auto">
            {EDGES.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]}
                stroke={visited > b ? STATUS_COLOR.success : STATUS_COLOR.pending}
                strokeWidth="3"
              />
            ))}
            {NODES.map(([x, y], i) => (
              <g key={i}>
                {visited === i + 1 && <circle cx={x} cy={y} r="17" fill="none" stroke={STATUS_COLOR.running} strokeWidth="3" strokeDasharray="8 6" className="xp-spin" />}
                <circle cx={x} cy={y} r="11" fill={visited > i ? STATUS_COLOR.success : STATUS_COLOR.pending} />
              </g>
            ))}
          </svg>
            <span className="font-mono text-xs font-semibold">DSA · Design Patterns</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="relative flex items-center">
            <div className="relative h-16 w-32 rounded-lg border-4 border-current p-1">
              <div
                className="h-full rounded-sm"
                style={{ width: `${charge * 100}%`, backgroundColor: chargeColor, transition: 'width 0.6s ease, background-color 0.6s ease' }}
              />
              <FaBolt className="absolute inset-0 m-auto h-7 w-7" />
            </div>
            <div className="h-6 w-2 rounded-r bg-current" />
          </div>
          <span className="font-mono text-xs font-semibold">
            {charge >= 1 ? '✓ Interview cleared → Adobe' : 'Recovering & upskilling…'}
          </span>
        </div>
      </div>
    </SceneLayer>
  );
};

export default CareerBreakScene;
