'use client';

import { useEffect, useRef, useState } from 'react';
import type { SlidingImagesConfig } from '../types';

type Phase = 'hidden' | 'slide-in' | 'pause' | 'fade-out';

interface UseHeaderSliderOptions {
  count: number;
  enabled?: boolean;
  initialIndex?: number;
  config?: SlidingImagesConfig;
}

const DEFAULT_CONFIG: Required<SlidingImagesConfig> = {
  slideInDurationMs: 2000,
  pauseDurationMs: 3000,
  slideOutDurationMs: 2000,
  intervalBetweenMs: 1000,
};

export function useHeaderSlider({
  count,
  enabled = true,
  initialIndex = 0,
  config,
}: UseHeaderSliderOptions) {
  const mergedConfig = { ...DEFAULT_CONFIG, ...config };

  const [index, setIndex] = useState(() => {
    if (count <= 0) return 0;
    return Math.min(Math.max(initialIndex, 0), count - 1);
  });

  const [phase, setPhase] = useState<Phase>('hidden');
  const [runKey, setRunKey] = useState(0);

  const timersRef = useRef<number[]>([]);
  const isRunningRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    if (count <= 0) return;
    setIndex((prev) => Math.min(Math.max(prev, 0), count - 1));
  }, [count]);

  useEffect(() => {
    if (!enabled || count <= 0) {
      clearTimers();
      isRunningRef.current = false;
      setPhase('hidden');
      return;
    }

    if (isRunningRef.current) return;
    isRunningRef.current = true;

    const schedule = () => {
      setPhase('slide-in');

      timersRef.current.push(
        window.setTimeout(() => {
          setPhase('pause');

          timersRef.current.push(
            window.setTimeout(() => {
              setPhase('fade-out');

              timersRef.current.push(
                window.setTimeout(() => {
                  setPhase('hidden');
                  setIndex((prev) => (prev + 1) % count);

                  timersRef.current.push(
                    window.setTimeout(() => {
                      schedule();
                    }, mergedConfig.intervalBetweenMs)
                  );
                }, mergedConfig.slideOutDurationMs)
              );
            }, mergedConfig.pauseDurationMs)
          );
        }, mergedConfig.slideInDurationMs)
      );
    };

    schedule();

    return () => {
      clearTimers();
      isRunningRef.current = false;
    };
  }, [
    count,
    enabled,
    mergedConfig.intervalBetweenMs,
    mergedConfig.pauseDurationMs,
    mergedConfig.slideInDurationMs,
    mergedConfig.slideOutDurationMs,
    runKey,
  ]);

  const pause = () => {
    clearTimers();
    isRunningRef.current = false;
    setPhase('pause');
  };

  const resume = () => {
    if (enabled && count > 0) {
      setPhase('hidden');
      isRunningRef.current = false;
      setRunKey((k) => k + 1);
    }
  };

  const goTo = (nextIndex: number) => {
    if (count <= 0) return;
    const safe = Math.min(Math.max(nextIndex, 0), count - 1);
    setIndex(safe);
  };

  return {
    index,
    phase,
    pause,
    resume,
    goTo,
  };
}
