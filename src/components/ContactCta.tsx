import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function ContactCta() {
  return (
    <section
      id="contact"
      className="contact-section scroll-mt-[var(--header-h)] py-20 sm:py-28"
    >
      <div className="contact-section__glow" aria-hidden />

      <div className="page-shell relative">
        <Reveal className="contact-section__layout">
          <div className="contact-section__intro">
            <p className="section-label">Contact</p>
            <h2 className="contact-section__title">Got something to build?</h2>
            <p className="contact-section__lede">
              Send a short note about the product, timeline, or idea. I usually
              reply within a day or two.
            </p>

            <div className="contact-section__direct">
              <p className="contact-section__label">Or write me directly</p>
              <CopyEmail className="mt-3" />

              <div className="contact-section__links">
                <a
                  href={site.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href={site.contact.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube ↗
                </a>
                <a href={site.contact.cv} download>
                  CV ↓
                </a>
              </div>

              <p className="contact-section__status">
                <span className="size-1.5 shrink-0 bg-accent" aria-hidden />
                {site.availability}
              </p>
            </div>
          </div>

          <div className="contact-section__panel">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
