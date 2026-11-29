import { Icon } from "../components/Icon";
import { PHONE_DISPLAY, PHONE_HREF } from "../siteConfig";

export function NotFoundPage() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pb-24 pt-32">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-teal-bright/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-display text-[8rem] font-medium italic leading-none text-teal/30 sm:text-[11rem]">
          404
        </p>
        <h1 className="-mt-6 text-balance text-4xl font-medium tracking-tight sm:text-5xl">
          That page has gone for a check-up.
        </h1>
        <p className="mt-5 text-lg text-ink-soft">
          We could not find what you were looking for. Head back home or give us a call.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/" className="btn-ink">
            Back to home
            <Icon name="arrow" className="h-4 w-4" />
          </a>
          <a href={PHONE_HREF} className="btn-ghost">
            <Icon name="phone" className="h-4 w-4 text-teal" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
