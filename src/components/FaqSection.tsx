import { FaqList } from "./FaqList";
import { Reveal } from "./Reveal";
import { HOME_FAQS } from "../data/faq";

export function FaqSection() {
  return (
    <section id="faq" className="bg-cream-warm py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">FAQs</p>
            <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Questions we are <em className="font-normal italic text-teal">often asked.</em>
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
              Can&rsquo;t see yours? Give us a call or send a request and we will be happy
              to help.
            </p>
          </div>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-8">
          <FaqList faqs={HOME_FAQS} />
        </Reveal>
      </div>
    </section>
  );
}
