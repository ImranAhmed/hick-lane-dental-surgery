import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus as Status } from "../lib/hours";

/** Re-checks every minute. Starts as `null` so server and client HTML match. */
export function useOpenStatus(): Status | null {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

type Props = {
  className?: string;
  /** Show only the dot and headline. */
  compact?: boolean;
};

export function OpenStatusPill({ className = "", compact = false }: Props) {
  const status = useOpenStatus();
  const open = status?.open ?? false;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-live="polite">
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
          status === null ? "bg-ink/20" : open ? "animate-pulse-dot bg-green-500" : "bg-tangerine"
        }`}
        aria-hidden="true"
      />
      <span className="leading-tight">
        <span className="block text-sm font-semibold">
          {status?.headline ?? "Mon–Fri · see hours"}
        </span>
        {!compact && (
          <span className="block text-xs opacity-70">
            {status?.detail ?? "Closed at weekends"}
          </span>
        )}
      </span>
    </span>
  );
}
