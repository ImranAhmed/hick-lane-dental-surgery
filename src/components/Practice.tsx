import { Icon, type IconName } from "./Icon";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";

const points: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "scan",
    title: "We show you what we see",
    body: "Where it is clinically justified, imaging helps us find problems early, and lets us show you exactly what is going on rather than just tell you.",
  },
  {
    icon: "message",
    title: "Clear, honest plans",
    body: "Your options and what each one costs, explained in plain English before anything begins. No pressure and no surprises.",
  },
  {
    icon: "heart",
    title: "Gentle, at your pace",
    body: "Nervous? Tell us. We will explain each step, check you are comfortable and pause whenever you need to.",
  },
];

export function Practice() {
  return (
    <section id="practice" className="relative overflow-hidden bg-ink-deep py-20 text-white sm:py-28">
      <div
        className="pointer-events-none absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-teal/30 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-coral/15 blur-[140px]"
        aria-hidden="true"
      />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-screen" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-teal-bright/50 via-transparent to-coral/30 opacity-60 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/15 shadow-glow">
              <div className="aspect-[4/3.3]">
                <Picture
                  name="imaging"
                  alt="A dental professional in gloves pointing at 3D dental scans on a tablet screen"
                  sizes="(min-width: 1024px) 640px, 92vw"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink-deep/50 to-transparent"
                aria-hidden="true"
              />
            </div>
            {/* Panoramic X-ray inset */}
            <div className="absolute -right-2 -top-6 w-40 rotate-3 overflow-hidden rounded-2xl border border-white/25 bg-black shadow-lift ring-1 ring-black/40 sm:-right-4 sm:w-52 lg:-right-8 lg:w-60">
              <Picture
                name="xray"
                alt="Panoramic dental X-ray showing a full set of upper and lower teeth"
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 160px"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-ink-deep/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur">
                Panoramic X-ray
              </span>
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/20 bg-ink/70 px-4 py-3 shadow-lift backdrop-blur-xl sm:left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral text-ink-deep">
                <Icon name="scan" className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold leading-tight">
                Modern diagnostics
                <span className="block text-xs font-normal text-white/60">
                  explained, never rushed
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <p className="eyebrow !text-teal-soft">The practice</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem]">
              Dentistry that{" "}
              <em className="font-normal italic text-coral">explains itself.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Good dental care starts with understanding. We take the time to talk, to
              listen and to make sure you know what is happening and why, because
              confident patients make better decisions about their health.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-6">
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-teal-soft">
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-white/65">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className="btn-coral">
              Book your visit
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href="/treatments/check-ups/" className="btn-ghost-light">
              What happens at a check-up
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
