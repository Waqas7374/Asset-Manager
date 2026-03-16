import { useState, useRef, useCallback } from "react";

export interface ApiLoaderState {
  loading: boolean;
  progress: number;
  statusText: string;
  error: string | null;
  done: boolean;
}

interface RunOptions {
  stages: { label: string; durationMs: number }[];
  onComplete?: () => void;
  onError?: (err: Error) => void;
  apiCall?: () => Promise<unknown>;
}

export function useApiLoader() {
  const [state, setState] = useState<ApiLoaderState>({
    loading: false,
    progress: 0,
    statusText: "",
    error: null,
    done: false,
  });

  const abortRef = useRef(false);

  const reset = useCallback(() => {
    abortRef.current = true;
    setState({ loading: false, progress: 0, statusText: "", error: null, done: false });
  }, []);

  const run = useCallback(async ({ stages, onComplete, onError, apiCall }: RunOptions) => {
    abortRef.current = false;
    setState({ loading: true, progress: 0, statusText: stages[0]?.label ?? "Starting...", error: null, done: false });

    const totalDuration = stages.reduce((sum, s) => sum + s.durationMs, 0);
    let elapsed = 0;

    try {
      // Kick off the real API call in parallel (optional)
      const apiPromise = apiCall ? apiCall() : Promise.resolve();

      // Animate progress through each stage
      for (let i = 0; i < stages.length; i++) {
        if (abortRef.current) return;
        const stage = stages[i];
        const stageStart = elapsed;
        const stageEnd = elapsed + stage.durationMs;
        const stepMs = 50;
        const steps = Math.ceil(stage.durationMs / stepMs);

        for (let s = 0; s <= steps; s++) {
          if (abortRef.current) return;
          await new Promise(r => setTimeout(r, stepMs));
          const stageElapsed = Math.min(s * stepMs, stage.durationMs);
          const totalElapsed = stageStart + stageElapsed;
          const pct = Math.min(Math.round((totalElapsed / totalDuration) * 100), 99);
          setState(prev => ({ ...prev, progress: pct, statusText: stage.label }));
        }

        elapsed = stageEnd;
      }

      // Wait for real api call to finish
      await apiPromise;

      if (!abortRef.current) {
        setState({ loading: false, progress: 100, statusText: "Complete", error: null, done: true });
        onComplete?.();
      }
    } catch (err) {
      if (!abortRef.current) {
        const message = err instanceof Error ? err.message : "An error occurred";
        setState(prev => ({ ...prev, loading: false, error: message, statusText: "Failed", done: false }));
        onError?.(err instanceof Error ? err : new Error(message));
      }
    }
  }, []);

  return { state, run, reset };
}
