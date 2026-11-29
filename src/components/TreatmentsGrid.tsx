import { Icon } from "./Icon";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";
import { getTreatment, type Treatment } from "../data/treatments";
import { treatmentPath } from "../routes";
import { PHONE_DISPLAY, PHONE_HREF } from "../siteConfig";

const arrowBtn =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:-rotate-45";

function CardText({ t, light = false }: { t: Treatment; light?: boolean }) {
  return (
    <>
      <h3
        className={`font-display text-2xl leading-tight tracking-tight sm:text-[1.7rem] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {t.name}
      </h3>
      <p className={`mt-2.5 text-[15px] leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>
        {t.blurb}
      </p>
    </>
  );
}

function SmallCard({ slug, className = "", delay = 0 }: { slug: string; className?: string; delay?: number }) {
  const t = getTreatment(slug)!;
  return (
    <Reveal delay={delay} className={className}>
      <a
        href={treatmentPath(t.slug)}
        className="group flex h-full min-h-[15rem] flex-col justify-between rounded-[1.75rem] bg-white p-6 transition duration-300 hover:-translate-y-1"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-ink transition group-hover:bg-tangerine">
          <Icon name={t.icon} className="h-6 w-6" />
        </span>
        <div className="mt-10">
          <CardText t={t} />
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            Learn more
            <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

export function TreatmentsGrid() {
  const checkups = getTreatment("check-ups")!;
  const whitening = getTreatment("whitening")!;
  const emergency = getTreatment("emergency")!;

  return (
    <section id="treatments" className="relative bg-sun-pale py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Treatments</p>
            <h2 className="mt-5 text-balance text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
              Care for every stage of <em className="hl">your smile.</em>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
            Prevention first, repair when it is needed. Every plan is explained in plain
            English, with the cost agreed before we begin.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* Check-ups (feature) */}
          <Reveal className="sm:col-span-2 lg:row-span-2">
            <a
              href={treatmentPath(checkups.slug)}
              className="group relative flex h-full min-h-[24rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-tangerine p-7 text-ink transition duration-300 hover:-translate-y-1 sm:p-9"
            >
              <div className="relative flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-sun">
                  <Icon name={checkups.icon} className="h-7 w-7" />
                </span>
                <span className={`${arrowBtn} bg-ink text-white`}>
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </div>
              <div className="relative mt-16">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink">
                  Where good dental health starts
                </p>
                <h3 className="mt-3 text-4xl leading-[1.02] sm:text-6xl">
                  {checkups.name}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink sm:text-lg">
                  {checkups.blurb} Many problems are painless in the early stages, so a
                  regular look is the best protection you have.
                </p>
              </div>
            </a>
          </Reveal>

          <SmallCard slug="hygiene" delay={80} />
          <SmallCard slug="fillings" delay={140} />

          {/* Emergency */}
          <Reveal delay={100} className="sm:col-span-2">
            <a
              href={treatmentPath(emergency.slug)}
              className="group relative flex h-full min-h-[15rem] flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] bg-ink p-7 transition duration-300 hover:-translate-y-1 sm:flex-row sm:items-end"
            >
              <div className="max-w-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tangerine text-ink">
                  <Icon name={emergency.icon} className="h-6 w-6" />
                </span>
                <div className="mt-8">
                  <CardText t={emergency} light />
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-sm font-semibold text-white">Emergency advice</span>
                <span className={`${arrowBtn} bg-tangerine text-ink`}>
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </div>
            </a>
          </Reveal>

          {/* Whitening (image) */}
          <Reveal delay={60} className="sm:col-span-2">
            <a
              href={treatmentPath(whitening.slug)}
              className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <Picture
                name="whitening"
                alt="A patient wearing protective glasses during a teeth whitening treatment"
                sizes="(min-width: 1024px) 640px, (min-width: 640px) 90vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                style={{ objectPosition: "72% 50%" }}
              />
              <div className="relative m-3 flex items-end justify-between gap-4 rounded-[1.25rem] bg-white p-6 sm:m-4">
                <div className="max-w-sm">
                  <CardText t={whitening} />
                </div>
                <span className={`${arrowBtn} bg-tangerine text-ink`}>
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </div>
            </a>
          </Reveal>

          <SmallCard slug="crowns-bridges" delay={80} />
          <SmallCard slug="root-canal" delay={140} />
          <SmallCard slug="dentures" delay={60} />

          {/* Help CTA */}
          <Reveal delay={120} className="sm:col-span-2 lg:col-span-3">
            <div className="relative flex h-full min-h-[15rem] flex-col justify-between gap-6 overflow-hidden rounded-[1.75rem] bg-mint p-7 text-ink sm:flex-row sm:items-center sm:p-9">
              <div className="relative max-w-md">
                <h3 className="text-3xl leading-tight sm:text-4xl">
                  Not sure what you need?
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">
                  That is what a check-up is for. We will take a look, talk you through
                  what we find and help you decide the next step.
                </p>
              </div>
              <div className="relative flex shrink-0 flex-col gap-3 sm:items-end">
                <a href="#book" className="btn-ink">
                  Request an appointment
                </a>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 text-sm font-bold text-ink underline decoration-2 underline-offset-4"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  or call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
