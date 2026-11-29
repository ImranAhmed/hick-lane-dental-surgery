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
        className={`font-display text-2xl font-medium leading-tight tracking-tight sm:text-[1.7rem] ${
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
        className="group flex h-full min-h-[15rem] flex-col justify-between rounded-[1.75rem] border border-ink/10 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-mist text-teal-deep transition group-hover:bg-teal group-hover:text-white">
          <Icon name={t.icon} className="h-6 w-6" />
        </span>
        <div className="mt-10">
          <CardText t={t} />
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-deep">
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
    <section id="treatments" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Treatments</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
              Care for every stage of <em className="font-normal italic text-teal">your smile.</em>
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
              className="group relative flex h-full min-h-[24rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-teal-deep via-teal to-teal-bright p-7 text-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-9"
            >
              <div
                className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/20"
                aria-hidden="true"
              />
              <div
                className="absolute -right-10 -top-10 h-56 w-56 rounded-full border border-white/20"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-white/10 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                  <Icon name={checkups.icon} className="h-7 w-7" />
                </span>
                <span className={`${arrowBtn} bg-white text-teal-deep`}>
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </div>
              <div className="relative mt-16">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  Where good dental health starts
                </p>
                <h3 className="mt-3 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                  {checkups.name}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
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
              className="group relative flex h-full min-h-[15rem] flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] bg-coral-soft p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:flex-row sm:items-end"
            >
              <div className="max-w-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coral text-ink-deep">
                  <Icon name={emergency.icon} className="h-6 w-6" />
                </span>
                <div className="mt-8">
                  <CardText t={emergency} />
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-sm font-semibold text-ink">Emergency advice</span>
                <span className={`${arrowBtn} bg-ink text-white`}>
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </div>
            </a>
          </Reveal>

          {/* Whitening (image) */}
          <Reveal delay={60} className="sm:col-span-2">
            <a
              href={treatmentPath(whitening.slug)}
              className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <Picture
                name="whitening"
                alt="A patient wearing protective glasses during a teeth whitening treatment"
                sizes="(min-width: 1024px) 640px, (min-width: 640px) 90vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                style={{ objectPosition: "72% 50%" }}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/55 to-transparent"
                aria-hidden="true"
              />
              <div className="relative flex items-end justify-between gap-4 p-7">
                <div className="max-w-sm">
                  <CardText t={whitening} light />
                </div>
                <span className={`${arrowBtn} bg-white text-ink`}>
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
            <div className="relative flex h-full min-h-[15rem] flex-col justify-between gap-6 overflow-hidden rounded-[1.75rem] bg-ink p-7 text-white shadow-soft sm:flex-row sm:items-center sm:p-9">
              <div
                className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal/40 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative max-w-md">
                <h3 className="font-display text-3xl font-medium leading-tight tracking-tight">
                  Not sure what you need?
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                  That is what a check-up is for. We will take a look, talk you through
                  what we find and help you decide the next step.
                </p>
              </div>
              <div className="relative flex shrink-0 flex-col gap-3 sm:items-end">
                <a href="#book" className="btn-coral">
                  Request an appointment
                </a>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white"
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
