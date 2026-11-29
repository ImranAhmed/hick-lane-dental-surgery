import { useState } from "react";
import { Icon } from "./Icon";
import { useOpenStatus } from "./OpenStatus";
import { Reveal } from "./Reveal";
import {
  ADDRESS,
  AREAS_SERVED,
  HOURS,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  NHS_111_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  formatTime,
} from "../siteConfig";

export function HoursTable() {
  const status = useOpenStatus();
  return (
    <dl className="divide-y-2 divide-ink/10">
      {HOURS.map((h, i) => {
        const today = status?.todayIndex === i;
        return (
          <div
            key={h.day}
            className={`flex items-center justify-between gap-4 py-3.5 text-[15px] ${
              today ? "font-semibold text-ink" : "text-ink-soft"
            }`}
          >
            <dt className="flex items-center gap-2.5">
              {h.day}
              {today && (
                <span className="rounded-full bg-tangerine px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">
                  Today
                </span>
              )}
            </dt>
            <dd className={h.open ? "" : "text-ink-mute"}>
              {h.open && h.close ? `${formatTime(h.open)} – ${formatTime(h.close)}` : "Closed"}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Click-to-load map: nothing from Google loads until the visitor asks for it. */
function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[1.75rem] bg-mint">
      {loaded ? (
        <iframe
          title="Map showing Hick Lane Dental Surgery, 17 Hick Lane, Batley"
          src={MAPS_EMBED_URL}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div
            className="absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(27,21,3,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(27,21,3,0.12)_1px,transparent_1px)] [background-size:36px_36px]"
            aria-hidden="true"
          />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-tangerine text-ink">
            <Icon name="pin" className="h-8 w-8" />
          </span>
          <p className="relative mt-5 font-display text-3xl font-bold tracking-tight">17 Hick Lane, Batley</p>
          <p className="relative mt-1 text-sm text-ink">{ADDRESS.postcode}</p>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setLoaded(true)} className="btn-ink">
              Show map
            </button>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Get directions
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </a>
          </div>
          <p className="relative mt-4 max-w-xs text-xs text-ink-mute">
            Showing the map loads content from Google. See our{" "}
            <a href="/privacy/" className="underline underline-offset-2">
              privacy notice
            </a>
            .
          </p>
        </div>
      )}
    </div>
  );
}

export function Visit() {
  return (
    <section id="visit" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Visit us</p>
          <h2 className="mt-5 text-balance text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            Find us on <em className="hl">Hick Lane.</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            We are at {ADDRESS.street}, {ADDRESS.locality}, and welcome patients from{" "}
            {AREAS_SERVED.slice(1, -1).join(", ")} and {AREAS_SERVED[AREAS_SERVED.length - 1]}.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-[1.75rem] bg-sun-pale p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-sun">
                  <Icon name="clock" className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight">Opening hours</h3>
                  <p className="text-sm text-ink-soft">Closed at weekends</p>
                </div>
              </div>

              <div className="mt-6">
                <HoursTable />
              </div>

              <address className="mt-6 border-t-2 border-ink/10 pt-6 text-[15px] not-italic leading-relaxed text-ink-soft">
                <span className="block font-semibold text-ink">Hick Lane Dental Surgery</span>
                {ADDRESS.street}, {ADDRESS.locality}
                <br />
                {ADDRESS.region}, {ADDRESS.postcode}
              </address>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={PHONE_HREF} className="btn-ink flex-1">
                  <Icon name="phone" className="h-4 w-4" />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex-1"
                >
                  Directions
                  <Icon name="arrowUpRight" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <MapEmbed />
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-5">
          <div className="flex flex-col gap-4 rounded-[1.75rem] bg-tangerine p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-tangerine">
                <Icon name="bolt" className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight">
                  Dental emergency when we are closed?
                </h3>
                <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-ink">
                  Call NHS 111 for urgent dental advice. For swelling that affects breathing
                  or swallowing, uncontrolled bleeding or a serious injury, call 999.
                </p>
              </div>
            </div>
            <a
              href={NHS_111_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ink shrink-0"
            >
              NHS 111 online
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
