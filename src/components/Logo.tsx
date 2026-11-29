export const TOOTH_PATH =
  "M16 6.5C14 4.5 9.5 4 7.5 7 5.8 9.6 6.6 13 7.7 16c.9 2.5.9 5 1.7 8 .5 2 1.9 2.5 2.8 1 1.2-2 1.6-5 3.8-5s2.6 3 3.8 5c.9 1.5 2.3 1 2.8-1 .8-3 .8-5.5 1.7-8 1.1-3 1.9-6.4.2-9C22.5 4 18 4.5 16 6.5Z";

export function ToothMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="18" fill="#0E8A8C" />
      <path transform="translate(10 10) scale(1.5)" fill="#fff" d={TOOTH_PATH} />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const main = tone === "dark" ? "text-ink" : "text-white";
  const sub = tone === "dark" ? "text-teal-deep" : "text-teal-soft";
  return (
    <span className="flex items-center gap-3">
      <ToothMark className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[19px] font-semibold tracking-tight sm:text-[21px] ${main}`}>
          Hick Lane
        </span>
        {/* Keeps the accessible name "Hick Lane Dental Surgery" with a proper space. */}
        <span className="sr-only"> </span>
        <span className={`mt-1 text-[10px] font-bold uppercase tracking-[0.26em] ${sub}`}>
          Dental Surgery
        </span>
      </span>
    </span>
  );
}
