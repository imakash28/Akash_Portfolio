import React from 'react';
import { useScene, STATUS_COLOR } from './scene';
import { SceneLayer } from './SceneParts';

// Learning path: checkpoints light up one by one, leading into the first engineering role.
const POINTS = [
  { label: 'Java', x: 70, y: 100 },
  { label: 'OOP', x: 280, y: 45 },
  { label: 'Spring Boot', x: 490, y: 100 },
  { label: 'REST APIs', x: 700, y: 45 },
  { label: 'DSA', x: 910, y: 100 },
];
const PATH = `M${POINTS.map((p) => `${p.x} ${p.y}`).join(' L')}`;
const TICKS_PER_POINT = 2;
const TOTAL_TICKS = POINTS.length * TICKS_PER_POINT + 4;

const LearningPathScene = () => {
  const { ref, running, tick } = useScene(TOTAL_TICKS, 700);
  const reached = Math.min(Math.floor(tick / TICKS_PER_POINT) + 1, POINTS.length);
  const progress = ((reached - 1) / (POINTS.length - 1)) * 100;
  const done = tick >= POINTS.length * TICKS_PER_POINT;

  return (
    <SceneLayer sceneRef={ref} running={running}>
      <svg viewBox="0 0 1000 150" className="absolute inset-x-4 sm:inset-x-8 top-1/2 -translate-y-1/2 w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] h-auto max-h-full" fill="currentColor">
        <path d={PATH} fill="none" stroke={STATUS_COLOR.pending} strokeWidth="4" strokeDasharray="8 8" />
        <path
          d={PATH}
          pathLength="100"
          fill="none"
          stroke={STATUS_COLOR.success}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="100"
          style={{ strokeDashoffset: 100 - progress, transition: 'stroke-dashoffset 0.6s ease' }}
        />
        {POINTS.map((p, i) => (
          <g key={p.label}>
            {i === reached - 1 && !done && (
              <circle cx={p.x} cy={p.y} r="20" fill="none" stroke={STATUS_COLOR.running} strokeWidth="3" strokeDasharray="9 7" className="xp-spin" />
            )}
            <circle cx={p.x} cy={p.y} r="13" fill={i < reached ? STATUS_COLOR.success : STATUS_COLOR.pending} />
            <text x={p.x} y={p.y < 70 ? p.y - 26 : p.y + 40} textAnchor="middle" fontSize="14" fontWeight="600">
              {p.label}
            </text>
          </g>
        ))}
        {done && (
          <text x="990" y="40" textAnchor="end" fontSize="15" fontWeight="700" fill={STATUS_COLOR.success}>
            → Matilda Cloud
          </text>
        )}
      </svg>
    </SceneLayer>
  );
};

export default LearningPathScene;
