import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { TREATMENTS } from "../data/treatments";
import { treatmentPath } from "../routes";
import {
  ADDRESS,
  BUSINESS_LEGAL_NAME,
  CQC_URL,
  HOURS,
  MAPS_DIRECTIONS_URL,
  NHS_111_URL,
  NHS_LISTING_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  formatTime,
} from "../siteConfig";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-20 text-white/85 lg:pb-10">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="/">
              <Logo tone="light" />
            </a>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/75">
              A family-run private and NHS dental practice in Batley since 2008. Clear
              advice, honest costs and care at your pace.
            </p>
            <address className="mt-6 text-[15px] not-italic leading-relaxed">
              <span className="block font-semibold text-white">{ADDRESS.street}</span>
              <span className="block">{ADDRESS.locality}, {ADDRESS.region}</span>
              <span className="block">{ADDRESS.postcode}</span>
            </address>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={PHONE_HREF} className="btn-primary !px-5 !py-3">
                <Icon name="phone" className="h-4 w-4" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light !px-5 !py-3"
              >
                Directions
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Treatments" className="lg:col-span-3 lg:col-start-6">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-mint">
              Treatments
            </h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              {TREATMENTS.map((t) => (
                <li key={t.slug}>
                  <a href={treatmentPath(t.slug)} className="transition hover:text-mint">
                    {t.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-mint">
              Opening hours
            </h2>
            <dl className="mt-5 space-y-2.5 text-[15px]">
              {HOURS.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between gap-6 border-b border-white/15 pb-2.5 last:border-0"
                >
                  <dt>{h.day}</dt>
                  <dd className={h.open ? "text-white" : "text-white/70"}>
                    {h.open && h.close
                      ? `${formatTime(h.open)} – ${formatTime(h.close)}`
                      : "Closed"}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Dental problem when we are closed? Call{" "}
              <a
                href={NHS_111_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-azure decoration-2 underline-offset-4"
              >
                NHS 111
              </a>{" "}
              for urgent advice. In a life-threatening emergency, call 999.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            {BUSINESS_LEGAL_NAME}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a
                href={CQC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-mint"
              >
                CQC inspection reports
              </a>
            </li>
            <li>
              <a
                href={NHS_LISTING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-mint"
              >
                NHS listing
              </a>
            </li>
            <li>
              <a href="/privacy/" className="transition hover:text-mint">
                Privacy notice
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
