import { Icon } from "./Icon";
import { MAPS_DIRECTIONS_URL, PHONE_HREF } from "../siteConfig";

/** Thumb-reach action bar, phones and small tablets only. */
export function MobileBar() {
  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-40 px-3 pt-2 lg:hidden">
      <div className="mx-auto flex max-w-md items-stretch gap-2 rounded-[1.6rem] border border-white/60 bg-cream/90 p-2 shadow-lift backdrop-blur-xl">
        <a
          href={PHONE_HREF}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-coral px-4 py-3 text-[15px] font-bold text-ink-deep"
        >
          <Icon name="phone" className="h-[18px] w-[18px]" />
          Call
        </a>
        <a
          href="/#book"
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3 text-[15px] font-semibold text-white"
        >
          <Icon name="calendar" className="h-[18px] w-[18px]" />
          Book
        </a>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get directions (opens Google Maps)"
          className="flex w-14 items-center justify-center rounded-2xl bg-teal-mist text-teal-deep"
        >
          <Icon name="pin" className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
