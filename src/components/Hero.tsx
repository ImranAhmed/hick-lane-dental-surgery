import { Icon } from "./Icon";
import { OpenStatusPill } from "./OpenStatus";
import { Picture } from "./Picture";
import { HERO_SIZES } from "../lib/hero";
import { CQC_URL, PHONE_DISPLAY, PHONE_HREF } from "../siteConfig";

const reassurance = [
  "Registered with the Care Quality Commission",
  "Private and NHS dentistry for the whole family",
  "Options and costs explained before treatment",
  "Nervous patients very welcome",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-teal-mist via-cream to-cream" />
        <div className="absolute -left-32 top-10 h-[34rem] w-[34rem] rounded-full bg-teal-bright/20 blur-[120px]" />
        <div className="absolute -right-24 top-40 h-[30rem] w-[30rem] rounded-full bg-coral/20 blur-[130px]" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-multiply" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="eyebrow animate-rise">Dentist in Batley, West Yorkshire</p>

          <h1
            className="mt-6 animate-rise text-balance text-[clamp(2.75rem,6.4vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.025em] text-ink"
            style={{ animationDelay: "80ms" }}
          >
            Gentle, modern{" "}
            <em className="font-normal italic text-teal">dentistry</em> in Batley.
          </h1>

          <p
            className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-ink-soft sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Hick Lane Dental Surgery is a trusted private and NHS dental practice on Hick
            Lane. From routine check-ups to emergency care, we explain everything clearly so
            you can feel at ease from the moment you walk in.
          </p>

          <div
            className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <a href="#book" className="btn-coral !px-7 !py-4 text-base">
              Book an appointment
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={PHONE_HREF} className="btn-ghost !px-7 !py-4 text-base">
              <Icon name="phone" className="h-4 w-4 text-teal" />
              {PHONE_DISPLAY}
            </a>
          </div>

          <ul
            className="mt-10 animate-rise space-y-3"
            style={{ animationDelay: "320ms" }}
          >
            {reassurance.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-ink-soft">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal-deep">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
                {item === reassurance[0] ? (
                  <a
                    href={CQC_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/20 underline-offset-4 transition hover:text-ink hover:decoration-teal"
                  >
                    {item}
                  </a>
                ) : (
                  item
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div
          className="relative mx-auto w-full max-w-[34rem] animate-rise lg:col-span-6 lg:max-w-none lg:pl-8"
          style={{ animationDelay: "200ms" }}
        >
          <div
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-teal-soft/80 to-transparent blur-2xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto aspect-[4/4.6] w-full max-w-[34rem] overflow-hidden rounded-t-[999px] rounded-b-[2.25rem] bg-teal-soft shadow-lift ring-1 ring-ink/5 lg:mr-0">
            <Picture
              name="checkup"
              alt="A dentist examining a patient's teeth with a mirror and probe during a check-up"
              sizes={HERO_SIZES}
              priority
              className="h-full w-full object-cover"
              style={{ objectPosition: "64% 50%" }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink-deep/35 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Floating cards */}
          <div className="absolute -left-2 bottom-10 animate-float sm:-left-8">
            <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3.5 text-ink shadow-lift backdrop-blur-xl">
              <OpenStatusPill />
            </div>
          </div>

          <a
            href={CQC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -right-1 top-24 hidden animate-float-slow sm:block lg:-right-4"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3.5 shadow-lift backdrop-blur-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal text-white">
                <Icon name="shield" className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-ink">CQC registered</span>
                <span className="block text-xs text-ink-mute">View inspection reports</span>
              </span>
            </div>
          </a>

          <div className="absolute -bottom-4 right-6 hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lift sm:flex">
            <Icon name="pin" className="h-4 w-4 text-coral" />
            17 Hick Lane, WF17 5TD
          </div>
        </div>
      </div>
    </section>
  );
}
