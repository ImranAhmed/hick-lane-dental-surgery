import { Icon, type IconName } from "./Icon";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";
import { treatmentPath } from "../routes";

const habits: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "sparkle",
    title: "Brush twice a day, for two minutes",
    body: "Use a fluoride toothpaste, last thing at night and at one other time. Spit, but do not rinse, so the fluoride keeps working.",
  },
  {
    icon: "check",
    title: "Clean between your teeth",
    body: "Interdental brushes or floss reach the surfaces a toothbrush cannot. Ask us which suits your teeth best.",
  },
  {
    icon: "heart",
    title: "Go easy on sugary snacks and drinks",
    body: "With decay, how often you have sugar matters as much as how much. Keep it to mealtimes where you can.",
  },
];

export function Prevention() {
  return (
    <section
      id="prevention"
      className="relative overflow-hidden bg-cream-warm py-20 sm:py-28"
      aria-labelledby="prevention-heading"
    >
      <div
        className="pointer-events-none absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full bg-coral/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Copy */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Prevention</p>
            <h2
              id="prevention-heading"
              className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl"
            >
              The best treatment is the one you{" "}
              <em className="font-normal italic text-teal">never need.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              Most dental problems build up slowly and quietly. A few good habits at
              home, plus regular check-ups and hygiene visits, go a long way towards
              keeping your teeth and gums healthy.
            </p>
          </Reveal>

          <ul className="mt-9 space-y-5">
            {habits.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 80} className="flex gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-mist text-teal-deep">
                  <Icon name={h.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold text-ink">{h.title}</h3>
                  <p className="mt-1 max-w-md text-[15px] leading-relaxed text-ink-soft">{h.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={160} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={treatmentPath("hygiene")} className="btn-ink whitespace-nowrap">
              Hygiene appointments
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={treatmentPath("check-ups")} className="btn-ghost whitespace-nowrap">
              Regular check-ups
            </a>
          </Reveal>
        </div>

        {/* Photo collage */}
        <Reveal className="lg:col-span-7" delay={80}>
          <div className="grid grid-cols-12 gap-3 sm:gap-4">
            <div className="col-span-7 row-span-2">
              <div className="relative h-full min-h-[18rem] overflow-hidden rounded-[2rem] bg-[#E3B800] shadow-lift ring-1 ring-ink/5">
                <Picture
                  name="brush"
                  alt="An orange toothbrush loaded with green toothpaste on a yellow background"
                  sizes="(min-width: 1024px) 400px, 58vw"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: "60% 30%" }}
                />
              </div>
            </div>

            <div className="col-span-5">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.75rem] bg-ink shadow-soft ring-1 ring-ink/5">
                <Picture
                  name="bite"
                  alt="Close-up of healthy teeth in a natural bite, held open with a cheek retractor"
                  sizes="(min-width: 1024px) 290px, 40vw"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: "45% 50%" }}
                />
              </div>
            </div>

            <div className="col-span-5">
              <div className="flex h-full min-h-[9rem] flex-col justify-between rounded-[1.75rem] bg-ink p-5 text-white shadow-soft sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral text-ink-deep">
                  <Icon name="calendar" className="h-5 w-5" />
                </span>
                <p className="mt-6 font-display text-xl leading-snug tracking-tight sm:text-2xl">
                  We will tell you how often <em className="italic text-coral">you</em> need
                  to be seen.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
