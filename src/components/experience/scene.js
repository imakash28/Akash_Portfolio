import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export const STATUS_COLOR = {
  pending: '#94a3b8',
  running: '#3b82f6',
  success: '#22c55e',
};

// [start, end) tick window -> Blue Ocean-style stage status
export function statusAt(tick, [start, end]) {
  if (tick < start) return 'pending';
  if (tick < end) return 'running';
  return 'success';
}

/**
 * Drives a looping, tick-based scene. Ticks only advance while the scene is on screen,
 * and reduced-motion users get the final (completed) frame as a static image.
 */
export function useScene(totalTicks, intervalMs = 700) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const running = inView && !reduceMotion;
  const [state, setState] = useState({ tick: 0, cycle: 0 });

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setState(({ tick, cycle }) =>
        tick + 1 >= totalTicks ? { tick: 0, cycle: cycle + 1 } : { tick: tick + 1, cycle },
      );
    }, intervalMs);
    return () => clearInterval(id);
  }, [running, totalTicks, intervalMs]);

  return {
    ref,
    running,
    tick: reduceMotion ? totalTicks - 1 : state.tick,
    cycle: state.cycle,
  };
}
