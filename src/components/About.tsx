import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { DENTISTS, ESTABLISHED_YEAR, LED_SINCE_YEAR } from "../siteConfig";

const facts = [
  { value: String(ESTABLISHED_YEAR), label: "Established in Batley" },
  { value: "NHS + private", label: "Dentistry under one roof" },
  { value: "Family-run", label: `Led by ${DENTISTS[0]} and ${DENTISTS[1]} since ${LED_SINCE_YEAR}` },
];

export function About() {
  return (
    <section
      id="about"
      className="relative border-y border-ink/5 bg-white py-20 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">About the practice</p>
          <h2
            id="about-heading"
            className="mt-5 text-balance text-4xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem]"
          >
            Welcome to your trusted{" "}
            <em className="font-normal italic text-teal">private and NHS</em> dental practice
            on 17 Hick Lane in Batley.
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Established in {ESTABLISHED_YEAR}, Hick Lane Dental Surgery has steadily gained a
            reputation for being a trusted dental practice for modern NHS and private dental
            treatments.
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
            From preventive care and routine check-ups to advanced cosmetic and restorative
            procedures, we offer a full spectrum of dental services tailored to meet the needs
            of every patient at every stage of life.
          </p>
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal as="li" key={f.value} delay={i * 80}>
              <div className="h-full rounded-3xl border border-ink/10 bg-cream px-6 py-5 text-center">
                <p className="font-display text-2xl font-medium tracking-tight text-teal-deep">
                  {f.value}
                </p>
                <p className="mt-1 text-sm leading-snug text-ink-soft">{f.label}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-ink p-8 text-white shadow-lift sm:p-11">
              <div
                className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/40 blur-3xl"
                aria-hidden="true"
              />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-coral text-ink-deep">
                <Icon name="pin" className="h-6 w-6" />
              </span>
              <p className="relative mt-8 font-display text-2xl font-normal leading-snug tracking-tight sm:text-[2rem] sm:leading-[1.25]">
                Situated on Hick Lane in the historic market town of Batley, our purpose-built
                facility has been serving{" "}
                <em className="italic text-coral">generations of families</em> with quality
                general and cosmetic dental treatments for almost two decades.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="h-full rounded-[2rem] border border-ink/10 bg-cream p-8 shadow-soft sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-mist text-teal-deep">
                <Icon name="heart" className="h-6 w-6" />
              </span>
              <p className="mt-7 text-[17px] leading-relaxed text-ink-soft">
                Pushing the legacy forward, our practice has been led by{" "}
                <strong className="font-semibold text-ink">{DENTISTS[0]}</strong> and{" "}
                <strong className="font-semibold text-ink">{DENTISTS[1]}</strong> since{" "}
                {LED_SINCE_YEAR}. As a family-run practice, we operate on a simple yet profound
                principle: to provide exceptional dental care in a welcoming, family-oriented
                environment to every patient who walks through our doors.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-ink-soft">
            Providing quality private and NHS dentistry including cosmetic, restorative and
            preventative dental treatments in West Yorkshire including Batley, Dewsbury,
            Wakefield, Morley, Leeds and surrounding areas.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
