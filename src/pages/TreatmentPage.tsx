import { FaqList } from "../components/FaqList";
import { HoursTable } from "../components/Visit";
import { Icon } from "../components/Icon";
import { OpenStatusPill } from "../components/OpenStatus";
import { Picture } from "../components/Picture";
import { Reveal } from "../components/Reveal";
import type { ImageKey } from "../data/imageManifest";
import { TREATMENTS, getTreatment } from "../data/treatments";
import { treatmentPath } from "../routes";
import { NHS_111_URL, PHONE_DISPLAY, PHONE_HREF } from "../siteConfig";

const IMAGE_ALT: Record<ImageKey, string> = {
  checkup: "A dentist examining a patient's teeth with a mirror and probe",
  imaging: "A gloved hand pointing at 3D dental scans on a tablet",
  whitening: "A patient wearing protective glasses during a teeth whitening treatment",
  xray: "A panoramic dental X-ray of the upper and lower teeth",
  brush: "An orange toothbrush loaded with green toothpaste on a yellow background",
  bite: "A close-up of healthy teeth in a natural bite",
  exam: "A dentist examining a young patient's teeth with a dental probe",
  model: "A dental teaching model of the upper and lower jaw with teeth and gums",
};

export function TreatmentPage({ slug }: { slug: string }) {
  const t = getTreatment(slug);
  if (!t) return null;
  const related = t.related
    .map((s) => TREATMENTS.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const isEmergency = t.slug === "emergency";

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-b from-teal-mist via-cream to-cream" />
          <div className="absolute -left-24 top-0 h-[28rem] w-[28rem] rounded-full bg-teal-bright/20 blur-[120px]" />
          <div className="absolute -right-16 top-32 h-[24rem] w-[24rem] rounded-full bg-coral/15 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="animate-rise text-sm text-ink-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a href="/" className="transition hover:text-ink">Home</a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/#treatments" className="transition hover:text-ink">Treatments</a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-ink">{t.name}</li>
            </ol>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span
                className="inline-flex h-14 w-14 animate-rise items-center justify-center rounded-2xl bg-teal text-white shadow-soft"
              >
                <Icon name={t.icon} className="h-7 w-7" />
              </span>
              <h1
                className="mt-6 animate-rise text-balance text-[clamp(2.4rem,5.4vw,4.4rem)] font-medium leading-[1.04] tracking-[-0.025em]"
                style={{ animationDelay: "80ms" }}
              >
                {t.h1}
              </h1>
              <p
                className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-ink-soft sm:text-xl"
                style={{ animationDelay: "160ms" }}
              >
                {t.lead}
              </p>
              <div
                className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "240ms" }}
              >
                <a href="/#book" className="btn-coral !px-7 !py-4 text-base">
                  Book an appointment
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
                <a href={PHONE_HREF} className="btn-ghost !px-7 !py-4 text-base">
                  <Icon name="phone" className="h-4 w-4 text-teal" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="animate-rise lg:col-span-6" style={{ animationDelay: "160ms" }}>
              <div className="relative">
                <div
                  className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-soft to-coral-soft opacity-70 blur-2xl"
                  aria-hidden="true"
                />
                <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-teal-soft shadow-lift ring-1 ring-ink/5">
                  <Picture
                    name={t.image}
                    alt={`${IMAGE_ALT[t.image]}, illustrating ${t.name.toLowerCase()}`}
                    sizes="(min-width: 1024px) 640px, 92vw"
                    priority
                    className="h-full w-full object-cover"
                    style={{ objectPosition: t.imagePosition }}
                  />
                </div>
                <div className="absolute -bottom-4 left-5 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 shadow-lift backdrop-blur-xl sm:left-8">
                  <OpenStatusPill />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <article className="prose-dental lg:col-span-7">
            {t.sections.map((s) => (
              <Reveal key={s.heading}>
                <h2 className="!mt-0 pt-10 first:pt-0">{s.heading}</h2>
                {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}

            <Reveal>
              <h2 className="!mt-0 pt-10">What to expect, step by step</h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                {t.steps.map((s, i) => (
                  <li
                    key={s.title}
                    className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft !pl-6 before:hidden"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-base text-white">
                      {i + 1}
                    </span>
                    <h3 className="!mt-4 font-display !text-xl font-medium">{s.title}</h3>
                    <p className="!mt-2 !text-[15px] !leading-relaxed">{s.body}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </article>

          <aside className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <Reveal>
                <div className="rounded-[2rem] bg-ink p-7 text-white shadow-lift sm:p-8">
                  <h2 className="font-display text-2xl font-medium tracking-tight">
                    {isEmergency ? "In pain right now?" : "Book this treatment"}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                    {isEmergency
                      ? "Call as early in the day as you can and tell us what has happened. We will do our best to help."
                      : "Call us or send a request. We will explain your options and the cost before anything begins."}
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <a href={PHONE_HREF} className="btn-coral">
                      <Icon name="phone" className="h-4 w-4" />
                      Call {PHONE_DISPLAY}
                    </a>
                    <a href="/#book" className="btn-ghost-light">
                      Request an appointment
                    </a>
                  </div>
                  {isEmergency && (
                    <p className="mt-5 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/70">
                      Closed? Use{" "}
                      <a
                        href={NHS_111_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white underline underline-offset-4"
                      >
                        NHS 111
                      </a>
                      . For breathing or swallowing difficulty, heavy bleeding or a serious
                      injury, call 999.
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="rounded-[2rem] border border-ink/10 bg-white p-7 shadow-soft sm:p-8">
                  <h2 className="font-display text-2xl font-medium tracking-tight">Opening hours</h2>
                  <div className="mt-3">
                    <HoursTable />
                  </div>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-cream-warm py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">FAQs</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              {t.name}: <em className="font-normal italic text-teal">common questions</em>
            </h2>
          </Reveal>
          <Reveal delay={80} className="mt-10">
            <FaqList faqs={t.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Related treatments</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 80}>
                <a
                  href={treatmentPath(r.slug)}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-mist text-teal-deep transition group-hover:bg-teal group-hover:text-white">
                    <Icon name={r.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">{r.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{r.blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-teal-deep">
                    Learn more
                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="px-5 pb-24 sm:px-8 lg:pb-28">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-ink via-ink to-teal-deep p-8 text-white sm:p-14">
            <div
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-coral/30 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-balance text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
                  Take the first step <em className="font-normal italic text-coral">today.</em>
                </h2>
                <p className="mt-4 text-lg text-white/70">
                  A friendly team, clear advice and honest costs, right here on Hick Lane.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="/#book" className="btn-coral !px-7 !py-4 text-base">
                  Book an appointment
                </a>
                <a href={PHONE_HREF} className="btn-ghost-light !px-7 !py-4 text-base">
                  <Icon name="phone" className="h-4 w-4" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
