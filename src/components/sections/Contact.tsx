import { siteConfig } from "../../config/site";
import { contactContent } from "../../content";
import { trackEvent } from "../../lib/analytics";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { Card, Container, Reveal, Section, SectionHeading } from "../ui";
import { ContactForm } from "./ContactForm";

export interface ContactProps {
  selectedPackage?: string;
  preselectedService?: string;
  selectionCount?: number;
  onClearPackage?: () => void;
}

const NEXT_STEPS = [
  "We review your goals and current channels within one business day.",
  "We talk on a short discovery call to agree the scope and timeline.",
  "You receive a written proposal for the work.",
];

const linkClass =
  "inline-flex min-h-11 items-center break-all font-display text-lg font-semibold text-offwhite underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-lime";

export function Contact({
  selectedPackage,
  preselectedService,
  selectionCount,
  onClearPackage,
}: ContactProps) {
  const directWhatsAppUrl = buildWhatsAppUrl();

  return (
    <Section id="contact" tone="charcoal" after="sky">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <SectionHeading
                title={contactContent.title}
                description={contactContent.subheadline}
                className="[&_h2]:lg:text-5xl"
              />

              <div className="mt-8 flex flex-col items-start gap-1">
                <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                  {siteConfig.email}
                </a>
                {directWhatsAppUrl && (
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("Contact", { source: "contact_sidebar" })
                    }
                    className={linkClass}
                  >
                    Message us on WhatsApp
                  </a>
                )}
                <p className="mt-1 text-sm text-muted">{siteConfig.location}</p>
              </div>

              <h3 className="mt-10 font-display text-lg font-semibold text-offwhite">
                What happens next
              </h3>
              <ol className="mt-4 border-l-2 border-lime/60">
                {NEXT_STEPS.map((step) => (
                  <li
                    key={step}
                    className="relative pb-4 pl-6 text-base leading-relaxed text-muted last:pb-0 before:absolute before:-left-[5px] before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-lime"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <Card variant="dark" className="relative p-5 sm:p-8 lg:p-10">
                <ContactForm
                  idPrefix="contact"
                  selectedPackage={selectedPackage}
                  preselectedService={preselectedService}
                  selectionCount={selectionCount}
                  onClearPackage={onClearPackage}
                />
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default Contact;
