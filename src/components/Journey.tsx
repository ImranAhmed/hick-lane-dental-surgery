import { Reveal } from "./Reveal";

const steps = [
  {
    title: "Get in touch",
    body: "Call us or send a request. Tell us about any worries, or if you would like a little extra time. We will find a slot that suits you.",
  },
  {
    title: "Meet your dentist",
    body: "We talk through your health and any concerns, examine your teeth, gums and mouth, and take X-rays only when they are needed.",
  },
  {
    title: "Agree your plan",
    body: "We explain what we found, your options and the cost, so that you can decide what happens next. No pressure.",
  },
];

export function Journey() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="journey-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Your first visit</p>
          <h2
            id="journey-heading"
            className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl"
          >
            Simple from the <em className="font-normal italic text-teal">very first call.</em>
          </h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-5 md:grid-cols-3">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-14 hidden h-px bg-gradient-to-r from-transparent via-teal/40 to-transparent md:block"
            aria-hidden="true"
          />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 110}>
              <div className="relative h-full rounded-[1.75rem] border border-ink/10 bg-white p-8 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-xl font-medium text-white">
                  {i + 1}
                </span>
                <h3 className="mt-7 font-display text-2xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
