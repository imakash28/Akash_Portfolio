import React from 'react';
import { SiKubernetes, SiJenkins } from 'react-icons/si';
import { useScene, statusAt, STATUS_COLOR } from './scene';
import { SceneLayer, StageNode, Edge } from './SceneParts';

// RESS as an internal product: one shared framework, consumed by our own CCD pipeline
// and served to other Adobe product teams — each lane runs the same stages, staggered.
const LANES = [
  { label: 'Creative Cloud Desktop · our own pipeline', y: 52, offset: 0 },
  { label: 'Plugin Installer · product team', y: 132, offset: 2 },
  { label: 'Other Adobe products · onboarded teams', y: 212, offset: 4 },
];
const STAGES = [
  { label: 'Build', x: 360, window: [1, 4] },
  { label: 'Sign', x: 540, window: [4, 6] },
  { label: 'Package', x: 720, window: [6, 8] },
  { label: 'Publish', x: 900, window: [8, 10] },
];
const HUB = { x: 30, y: 92, w: 190, h: 80 };
const TOTAL_TICKS = 18;

const shift = ([s, e], o) => [s + o, e + o];

const ReleaseFrameworkScene = () => {
  const { ref, running, tick, cycle } = useScene(TOTAL_TICKS, 650);
  const lastPublish = shift(STAGES[STAGES.length - 1].window, LANES[LANES.length - 1].offset)[1];
  const allDone = tick >= lastPublish;

  return (
    <SceneLayer sceneRef={ref} running={running}>
      <div className="absolute inset-x-4 sm:inset-x-8 top-1/2 -translate-y-1/2">
        <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs mb-2">
          <span className="flex items-center gap-2">
            <SiJenkins className="text-[#d33833]" />
            RESS › release › run #{2841 + cycle}
          </span>
          <span style={{ color: allDone ? STATUS_COLOR.success : STATUS_COLOR.running }}>
            {allDone ? '✓ all product pipelines green' : '● serving 3 product pipelines'}
          </span>
        </div>

        <svg viewBox="0 0 1000 260" className="w-full h-auto" fill="currentColor">
          <rect x={HUB.x} y={HUB.y} width={HUB.w} height={HUB.h} rx="14" fill="none" stroke="#8b5cf6" strokeWidth="4" />
          <text x={HUB.x + HUB.w / 2} y={HUB.y + 36} textAnchor="middle" fontSize="28" fontWeight="700" fill="#8b5cf6">
            RESS
          </text>
          <text x={HUB.x + HUB.w / 2} y={HUB.y + 62} textAnchor="middle" fontSize="14">
            Jenkins + Grunt framework
          </text>

          {LANES.map((lane) => {
            const statuses = STAGES.map((s) => statusAt(tick, shift(s.window, lane.offset)));
            const firstX = STAGES[0].x;
            return (
              <g key={lane.label}>
                <text x="260" y={lane.y - 22} fontSize="14" fontWeight="600">
                  {lane.label}
                </text>
                <Edge
                  d={`M${HUB.x + HUB.w} ${HUB.y + HUB.h / 2} C 245 ${HUB.y + HUB.h / 2}, 245 ${lane.y}, ${firstX - 18} ${lane.y}`}
                  status={statuses[0]}
                />
                {STAGES.slice(1).map((s, i) => (
                  <Edge key={s.label} d={`M${STAGES[i].x + 18} ${lane.y} H${s.x - 18}`} status={statuses[i + 1]} />
                ))}
                {STAGES.map((s, i) => (
                  <StageNode key={s.label} x={s.x} y={lane.y} status={statuses[i]} />
                ))}
              </g>
            );
          })}

          {STAGES.map((s) => (
            <text key={s.label} x={s.x} y="252" textAnchor="middle" fontSize="14" fontWeight="600">
              {s.label}
            </text>
          ))}
        </svg>
      </div>

      <SiKubernetes className="absolute -right-10 -bottom-10 h-48 w-48 text-[#326ce5] xp-spin-slow" />
      <div className="absolute right-36 bottom-6 hidden sm:grid grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="xp-pod h-4 w-4 rounded bg-[#326ce5]" style={{ animationDelay: `${i * 0.6}s` }} />
        ))}
      </div>
    </SceneLayer>
  );
};

export default ReleaseFrameworkScene;
