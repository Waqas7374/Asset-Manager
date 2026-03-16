import { X, CheckCircle2, AlertCircle } from "lucide-react";
import type { ApiLoaderState } from "@/hooks/useApiLoader";

interface ApiLoaderProps {
  state: ApiLoaderState;
  onDismiss: () => void;
  className?: string;
}

export function ApiLoader({ state, onDismiss, className = "" }: ApiLoaderProps) {
  if (!state.loading && !state.done && !state.error) return null;

  return (
    <div className={`rounded-xl border overflow-hidden transition-all ${
      state.error
        ? "border-destructive/30 bg-destructive/5"
        : state.done
        ? "border-green-500/30 bg-green-500/5"
        : "border-primary/20 bg-primary/5"
    } ${className}`}>
      <div className="flex items-start gap-3 px-3 py-3">
        {/* Icon / Spinner */}
        <div className="flex-shrink-0 mt-0.5">
          {state.loading && (
            <svg className="w-4 h-4 text-primary animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
              <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          {state.done && <CheckCircle2 size={16} className="text-green-500" />}
          {state.error && <AlertCircle size={16} className="text-destructive" />}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className={`text-xs font-semibold truncate ${
            state.error ? "text-destructive" : state.done ? "text-green-600 dark:text-green-400" : "text-primary"
          }`}>
            {state.error ?? state.statusText}
          </p>

          {/* Progress bar */}
          {(state.loading || state.done) && (
            <div className="mt-2">
              <div className="flex justify-between mb-1">
                <span className="text-[10px] text-muted-foreground">Progress</span>
                <span className="text-[10px] font-semibold text-foreground">{state.progress}%</span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-200 ease-out ${
                    state.done ? "bg-green-500" : "bg-primary"
                  }`}
                  style={{ width: `${state.progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Dismiss — only when not actively loading */}
        {!state.loading && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={11} />
          </button>
        )}
      </div>
    </div>
  );
}
