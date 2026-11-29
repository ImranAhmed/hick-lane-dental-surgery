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
    <section id="practice" className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem]">
              <div className="aspect-[4/3.3]">
                <Picture
                  name="imaging"
                  alt="A dental professional in gloves pointing at 3D dental scans on a tablet screen"
                  sizes="(min-width: 1024px) 640px, 92vw"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
            </div>
            {/* Panoramic X-ray inset */}
            <div className="absolute -right-2 -top-6 w-40 rotate-3 overflow-hidden rounded-2xl border-4 border-mint bg-black sm:-right-4 sm:w-52 lg:-right-8 lg:w-60">
              <Picture
                name="xray"
                alt="Panoramic dental X-ray showing a full set of upper and lower teeth"
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 160px"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-mint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                Panoramic X-ray
              </span>
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink sm:left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azure text-ink">
                <Icon name="scan" className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold leading-tight">
                Modern diagnostics
                <span className="block text-xs text-ink-mute">
                  explained, never rushed
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <p className="eyebrow !text-mint">The practice</p>
            <h2 className="mt-5 text-balance text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem]">
              Dentistry that{" "}
              <em className="hl">explains itself.</em>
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
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-ink">
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-bold">{p.title}</h3>
                  <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-white/75">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className="btn-primary">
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
