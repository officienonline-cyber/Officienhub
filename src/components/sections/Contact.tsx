import { Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "../../config/site";
import { contactContent } from "../../content";
import { trackEvent } from "../../lib/analytics";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { Card, Container, Reveal, Section, SectionHeading } from "../ui";
import { ContactForm } from "./ContactForm";

export interface ContactProps {
  selectedPackage?: string;
  preselectedService?: string;
  onClearPackage?: () => void;
}

export function Contact({
  selectedPackage,
  preselectedService,
  onClearPackage,
}: ContactProps) {
  const directWhatsAppUrl = buildWhatsAppUrl();

  return (
    <Section id="contact" variant="dark" className="pattern-grid-dark">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow={contactContent.eyebrow}
                title={contactContent.title}
                description={contactContent.subheadline}
              />

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-charcoal-card/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Studio Base
                    </div>
                    <div className="mt-0.5 font-display text-sm font-semibold text-offwhite">
                      {siteConfig.location} · Serving India &amp; Global Brands
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-charcoal-card/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Email Us
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 inline-block truncate font-display text-sm font-semibold text-offwhite transition-colors hover:text-lime"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {directWhatsAppUrl && (
                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-charcoal-card/70 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Quick Chat
                      </div>
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("Contact", { source: "contact_sidebar" })
                        }
                        className="mt-0.5 inline-block font-display text-sm font-semibold text-lime transition-colors hover:text-lime-hover"
                      >
                        Message us on WhatsApp ↗
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-charcoal-deep/80 p-5">
                <div className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                  What Happens Next
                </div>
                <ol className="mt-3 space-y-2.5 text-sm text-muted">
                  <li className="flex gap-2.5">
                    <span className="font-display font-bold text-offwhite">01.</span>
                    <span>
                      We review your brand goals and current channels within one
                      business day.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-display font-bold text-offwhite">02.</span>
                    <span>
                      We hop on a focused discovery call to align on scope and
                      timelines.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-display font-bold text-offwhite">03.</span>
                    <span>
                      You receive a tailored creative, marketing or automation
                      proposal.
                    </span>
                  </li>
                </ol>
              </div>
            </Reveal>
          </div>

          {/* Right inquiry form card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <Card variant="dark" className="relative p-6 sm:p-8 lg:p-10">
                <ContactForm
                  idPrefix="contact"
                  selectedPackage={selectedPackage}
                  preselectedService={preselectedService}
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
