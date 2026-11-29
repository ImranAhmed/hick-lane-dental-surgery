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
    <section className="relative overflow-hidden bg-sun-pale pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow animate-rise">Dentist in Batley, West Yorkshire</p>

          <h1
            className="mt-6 animate-rise text-balance text-[clamp(3.1rem,6.8vw,6.2rem)] leading-[0.94] tracking-[-0.045em] text-ink"
            style={{ animationDelay: "80ms" }}
          >
            Gentle, modern <em className="hl">dentistry</em> in Batley.
          </h1>

          <p
            className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-ink-soft sm:text-xl"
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
            <a href="#book" className="btn-ink !px-7 !py-4 text-base">
              Book an appointment
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={PHONE_HREF} className="btn-ghost !px-7 !py-4 text-base">
              <Icon name="phone" className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
          </div>

          <ul
            className="mt-10 animate-rise space-y-3"
            style={{ animationDelay: "320ms" }}
          >
            {reassurance.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-sun">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
                {item === reassurance[0] ? (
                  <a
                    href={CQC_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/40 decoration-2 underline-offset-4 transition hover:decoration-ink"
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
          className="relative mx-auto w-full max-w-[34rem] animate-rise lg:col-span-5 lg:max-w-none"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative aspect-[4/4.3] overflow-hidden rounded-[2.5rem] bg-sun-soft">
            <Picture
              name="checkup"
              alt="A dentist examining a patient's teeth with a mirror and probe"
              sizes={HERO_SIZES}
              priority
              className="h-full w-full object-cover"
              style={{ objectPosition: "50% 45%" }}
            />
          </div>

          <div
            className="absolute -left-2 -top-6 flex h-28 w-28 -rotate-[10deg] items-center justify-center rounded-full bg-tangerine text-center font-display text-[15px] font-extrabold uppercase leading-[1.05] tracking-tight text-ink sm:-left-8 sm:h-32 sm:w-32 sm:text-[17px]"
            aria-hidden="true"
          >
            NHS
            <br />+ private
          </div>

          <div className="absolute -left-2 bottom-10 sm:-left-8">
            <div className="rounded-2xl bg-white px-4 py-3.5 text-ink shadow-lift">
              <OpenStatusPill />
            </div>
          </div>

          <a
            href={CQC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -right-1 top-24 hidden sm:block lg:-right-4"
          >
            <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-lift">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-ink">
                <Icon name="shield" className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-ink">CQC registered</span>
                <span className="block text-xs text-ink-mute">View inspection reports</span>
              </span>
            </div>
          </a>

          <div className="absolute -bottom-4 right-6 hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white sm:flex">
            <Icon name="pin" className="h-4 w-4 text-tangerine" />
            17 Hick Lane, WF17 5TD
          </div>
        </div>
      </div>
    </section>
  );
}
