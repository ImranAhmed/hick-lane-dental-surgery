import { Icon } from "./Icon";
import type { Faq } from "../data/treatments";

/** Accessible, no-JS accordion built on <details>. Answers stay in the HTML for crawlers. */
export function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((item) => (
        <details key={item.q} className="group rounded-3xl bg-white transition-colors open:bg-mint">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5 text-left sm:px-8 sm:py-6">
            <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl">
              {item.q}
            </h3>
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint text-ink transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-mint">
              <Icon name="plus" className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </summary>
          <p className="max-w-2xl px-6 pb-6 text-[16px] leading-relaxed text-ink sm:px-8 sm:pb-7">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
