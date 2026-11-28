import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { useScene, statusAt, STATUS_COLOR } from './scene';
import { SceneLayer, StageNode, Edge } from './SceneParts';

// Developer lifecycle: write code -> commit -> push to GitHub -> CI build -> test -> deploy.
const CODE = [
  '@RestController',
  '@RequestMapping("/api/assets")',
  'public class AssetController {',
  '  @PostMapping("/discover")',
  '  public ResponseEntity<Job> discover() {',
  '    return ok(scheduler.schedule(job));',
  '  }',
  '}',
];
const STEPS = [
  { label: 'Code', window: [0, 8] },
  { label: 'Commit', window: [8, 9] },
  { label: 'Push', window: [9, 10] },
  { label: 'CI Build', window: [10, 12] },
  { label: 'Test', window: [12, 14] },
  { label: 'Deploy', window: [14, 16] },
];
const XS = [70, 240, 410, 580, 750, 920];
const TOTAL_TICKS = 20;

const DevLifecycleScene = () => {
  const { ref, running, tick } = useScene(TOTAL_TICKS, 600);
  const statuses = STEPS.map((s) => statusAt(tick, s.window));
  const activeIndex = Math.max(0, statuses.findIndex((s) => s === 'running'));
  const packetX = statuses.every((s) => s === 'success') ? XS[XS.length - 1] : XS[activeIndex];

  return (
    <SceneLayer sceneRef={ref} running={running}>
      <div className="absolute right-6 top-[18%] hidden md:block w-[min(400px,42%)] rounded-lg border-2 border-current font-mono text-[11px] leading-5">
        <div className="flex items-center gap-1.5 border-b-2 border-current px-3 py-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
          <span className="ml-2">AssetController.java</span>
        </div>
        <div className="px-3 py-2 min-h-[11rem]">
          {CODE.slice(0, Math.min(tick + 1, CODE.length)).map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line}
              {i === tick && tick < CODE.length && <span className="xp-caret">▍</span>}
            </div>
          ))}
          {tick >= 8 && <div className="mt-1 text-[#22c55e]">$ git commit -m &quot;feat(cmdb): asset discovery API&quot;</div>}
          {tick >= 9 && (
            <div className="flex items-center gap-1 text-[#22c55e]">
              $ git push origin feature/cmdb <FaGithub />
            </div>
          )}
          {tick >= 16 && <div style={{ color: STATUS_COLOR.success }}>✓ CI passed · deployed</div>}
        </div>
      </div>

      <svg viewBox="0 0 1000 120" className="absolute inset-x-4 sm:inset-x-8 bottom-[14%] w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] h-auto" fill="currentColor">
        {STEPS.slice(1).map((s, i) => (
          <Edge key={s.label} d={`M${XS[i] + 18} 50 H${XS[i + 1] - 18}`} status={statuses[i + 1]} />
        ))}
        {STEPS.map((s, i) => (
          <g key={s.label}>
            <StageNode x={XS[i]} y={50} status={statuses[i]} />
            <text x={XS[i]} y="100" textAnchor="middle" fontSize="16" fontWeight="600">
              {s.label}
            </text>
          </g>
        ))}
        <circle
          r="7"
          cy="50"
          fill="#f59e0b"
          style={{ transform: `translateX(${packetX}px)`, transition: 'transform 0.55s ease-in-out' }}
        />
      </svg>
    </SceneLayer>
  );
};

export default DevLifecycleScene;
