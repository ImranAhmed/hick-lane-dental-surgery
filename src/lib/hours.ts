import { HOURS, formatTime } from "../siteConfig";

export type OpenStatus = {
  open: boolean;
  /** Short headline, e.g. "Open now" */
  headline: string;
  /** Supporting line, e.g. "Closes at 5:30pm" */
  detail: string;
  /** Index into HOURS for the current UK day (Monday = 0). */
  todayIndex: number;
};

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Works out whether the practice is open, in UK local time. */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Monday";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const minutesNow = hour * 60 + minute;
  const todayIndex = Math.max(0, WEEKDAYS.indexOf(weekday));
  const today = HOURS[todayIndex];

  if (today.open && today.close) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (minutesNow >= open && minutesNow < close) {
      const closesSoon = close - minutesNow <= 30;
      return {
        open: true,
        headline: "Open now",
        detail: closesSoon
          ? `Closing soon, at ${formatTime(today.close)}`
          : `Open until ${formatTime(today.close)}`,
        todayIndex,
      };
    }
    if (minutesNow < open) {
      return {
        open: false,
        headline: "Closed right now",
        detail: `Opens today at ${formatTime(today.open)}`,
        todayIndex,
      };
    }
  }

  for (let step = 1; step <= 7; step++) {
    const idx = (todayIndex + step) % 7;
    const next = HOURS[idx];
    if (next.open) {
      const when = step === 1 ? "tomorrow" : next.day;
      return {
        open: false,
        headline: "Closed right now",
        detail: `Opens ${when} at ${formatTime(next.open)}`,
        todayIndex,
      };
    }
  }

  return { open: false, headline: "Closed", detail: "", todayIndex };
}
