import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { TREATMENTS } from "../data/treatments";
import { NETLIFY_FORM_NAME, PHONE_DISPLAY, PHONE_HREF } from "../siteConfig";

type Status = "idle" | "submitting" | "succeeded" | "error";

const encode = (data: Record<string, string>) =>
  Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");

const field =
  "mt-2 w-full rounded-2xl border border-ink/15 bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition placeholder:text-ink-mute/70 focus:border-teal focus:ring-4 focus:ring-teal/15";
const label = "block text-sm font-semibold text-ink";

const TREATMENT_OPTIONS = [
  "New patient check-up",
  ...TREATMENTS.filter((t) => t.slug !== "check-ups").map((t) => t.name),
  "Something else / not sure",
];

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("bot-field")) return;

    setStatus("submitting");
    try {
      const payload: Record<string, string> = { "form-name": NETLIFY_FORM_NAME };
      data.forEach((value, key) => {
        if (typeof value === "string") payload[key] = value;
      });
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("succeeded");
    } catch {
      setStatus("error");
    }
  }

  if (status === "succeeded") {
    return (
      <div
        role="status"
        className="flex min-h-[26rem] flex-col items-center justify-center rounded-[2rem] bg-white p-10 text-center shadow-lift"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal text-white">
          <Icon name="check" className="h-8 w-8" strokeWidth={2.5} />
        </span>
        <h3 className="mt-6 font-display text-3xl font-medium tracking-tight">Request received</h3>
        <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-ink-soft">
          Thank you. We will be in touch during opening hours to arrange your appointment. If
          it is urgent, please call us on{" "}
          <a href={PHONE_HREF} className="font-semibold text-teal-deep underline underline-offset-4">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-8">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      name={NETLIFY_FORM_NAME}
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="rounded-[2rem] bg-white p-6 shadow-lift sm:p-9"
    >
      <input type="hidden" name="form-name" value={NETLIFY_FORM_NAME} />
      <p className="hidden">
        <label>
          Do not fill this in: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>
            Full name
          </label>
          <input id="f-name" name="name" type="text" required autoComplete="name" className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="f-phone" className={label}>
            Phone number
          </label>
          <input id="f-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} placeholder="07… or landline" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-email" className={label}>
            Email <span className="font-normal text-ink-mute">(optional)</span>
          </label>
          <input id="f-email" name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="f-treatment" className={label}>
            What are you booking for?
          </label>
          <select id="f-treatment" name="treatment" className={`${field} cursor-pointer`} defaultValue={TREATMENT_OPTIONS[0]}>
            {TREATMENT_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-time" className={label}>
            Best time to call
          </label>
          <select id="f-time" name="best-time" className={`${field} cursor-pointer`} defaultValue="Any time">
            <option>Any time</option>
            <option>Morning</option>
            <option>Afternoon</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-message" className={label}>
            Anything we should know? <span className="font-normal text-ink-mute">(optional)</span>
          </label>
          <textarea
            id="f-message"
            name="message"
            rows={3}
            className={`${field} resize-y`}
            placeholder="For example, you are nervous, or a day that suits you best"
          />
          <p className="mt-2 text-xs text-ink-mute">
            Please do not include detailed medical information here. We will go through it
            when we speak.
          </p>
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
            <input
              type="checkbox"
              name="consent"
              value="yes"
              required
              className="mt-1 h-5 w-5 shrink-0 rounded border-ink/30 text-teal accent-teal"
            />
            <span>
              I am happy for Hick Lane Dental Surgery to use these details to contact me
              about my request, as described in the{" "}
              <a href="/privacy/" className="font-semibold text-teal-deep underline underline-offset-4">
                privacy notice
              </a>
              .
            </span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-coral mt-7 w-full !py-4 text-base disabled:pointer-events-none disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Request my appointment"}
        {status !== "submitting" && <Icon name="arrow" className="h-4 w-4" />}
      </button>

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-2xl bg-coral-soft px-4 py-3 text-sm leading-relaxed text-ink"
        >
          Sorry, that did not send. Please try again or call us on{" "}
          <a href={PHONE_HREF} className="font-semibold underline underline-offset-4">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      )}
    </form>
  );
}

export function BookSection() {
  return (
    <section id="book" className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-teal/35 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-coral/20 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow !text-teal-soft">Book an appointment</p>
          <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            Ready when <em className="font-normal italic text-coral">you are.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Send us a request and we will call you back during opening hours to find a time
            that suits you. Prefer to talk now? Ring us.
          </p>

          <a
            href={PHONE_HREF}
            className="group mt-9 flex max-w-sm items-center gap-4 rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur transition hover:border-white/40 hover:bg-white/10"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-coral text-ink-deep">
              <Icon name="phone" className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-teal-soft">
                Call the practice
              </span>
              <span className="mt-1 block font-display text-3xl font-medium tracking-tight">
                {PHONE_DISPLAY}
              </span>
            </span>
          </a>

          <ul className="mt-9 space-y-3.5 text-[15px] text-white/75">
            {[
              "No obligation. We will explain your options first",
              "Nervous patients welcome. Just let us know",
              "Dental emergency? Phone rather than use the form",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/30 text-teal-soft">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
