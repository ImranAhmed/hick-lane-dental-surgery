import {
  ADDRESS_ONE_LINE,
  BUSINESS_LEGAL_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "../siteConfig";

export function PrivacyPage() {
  return (
    <section className="pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-5 text-balance text-4xl font-medium tracking-[-0.02em] sm:text-6xl">
          Privacy notice
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft">
          This notice explains how {BUSINESS_LEGAL_NAME} uses the personal information you give
          us through this website. It does not cover your dental records, which are covered by
          the practice&rsquo;s separate patient privacy information.
        </p>

        <div className="prose-dental">
          <h2>Who we are</h2>
          <p>
            {BUSINESS_LEGAL_NAME}, {ADDRESS_ONE_LINE}. You can reach us on{" "}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
          </p>

          <h2>What we collect, and why</h2>
          <p>
            If you use the appointment request form, we collect the details you enter: your
            name, phone number, email address (optional), the treatment you are asking about,
            your preferred time to be called and any message you choose to add. We use them
            only to respond to your request and arrange an appointment. Our lawful basis is
            taking steps at your request before entering into a service with you, and our
            legitimate interest in answering enquiries.
          </p>
          <p>
            Please do not include detailed medical information in the form. We will discuss
            that with you directly.
          </p>

          <h2>Who handles your information</h2>
          <p>
            Form submissions are received through our website host, Netlify, which acts as a
            processor on our behalf, and are sent on to the practice. We do not sell your
            information or use it for marketing without your consent.
          </p>

          <h2>Cookies, analytics and third parties</h2>
          <p>
            This website does not use advertising or analytics cookies. Fonts and images are
            served from our own site. The map on our &ldquo;Visit us&rdquo; section only loads
            from Google if you press &ldquo;Show map&rdquo;. If you do, Google may set cookies
            and collect information under its own privacy policy.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiry details only as long as needed to deal with your request. If you
            become a patient, your information is then held in your dental record under the
            practice&rsquo;s patient privacy information and professional retention rules.
          </p>

          <h2>Your rights</h2>
          <p>
            Under UK data protection law you can ask to see the information we hold about you,
            to correct it, to have it deleted, to restrict or object to how we use it, and to
            receive a copy in a portable format. To use any of these rights, call or write to
            us using the details above.
          </p>
          <p>
            If you are unhappy with how we have handled your information, you can complain to
            the Information Commissioner&rsquo;s Office at{" "}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
              ico.org.uk
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
