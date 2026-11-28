import React from 'react';
import { cn } from '../../lib/utils';
import { STATUS_COLOR } from './scene';

// Full-card, non-interactive layer that sits behind the experience details.
export function SceneLayer({ sceneRef, running, className, children }) {
  return (
    <div
      ref={sceneRef}
      aria-hidden="true"
      className={cn(
        'xp-scene absolute inset-0 pointer-events-none select-none overflow-hidden text-foreground',
        'opacity-[0.30] dark:opacity-[0.36]',
        !running && 'xp-paused',
        className,
      )}
    >
      {children}
    </div>
  );
}

// Jenkins Blue Ocean-style stage circle: hollow (pending), spinning ring (running), check (success).
export function StageNode({ x, y, r = 14, status }) {
  const color = STATUS_COLOR[status];
  return (
    <g transform={`translate(${x} ${y})`}>
      {status === 'pending' && <circle r={r} fill="none" stroke={color} strokeWidth="3" />}
      {status === 'running' && (
        <>
          <circle r={r} fill={color} fillOpacity="0.25" stroke={color} strokeWidth="3" />
          <circle r={r + 6} fill="none" stroke={color} strokeWidth="3" strokeDasharray="12 9" className="xp-spin" />
        </>
      )}
      {status === 'success' && (
        <>
          <circle r={r} fill={color} />
          <path
            d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`}
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </g>
  );
}

// Connector whose color follows the stage it leads into; flows while that stage runs.
export function Edge({ d, status }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={STATUS_COLOR[status]}
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray={status === 'running' ? '10 8' : undefined}
      className={status === 'running' ? 'xp-flow' : undefined}
    />
  );
}
