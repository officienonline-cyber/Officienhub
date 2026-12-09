import { Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "../../config/site";
import { finalCtaContent } from "../../content";
import { trackEvent } from "../../lib/analytics";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { Button, Container, Reveal, Section } from "../ui";

export function FinalCta() {
  const whatsappUrl = buildWhatsAppUrl();

  const handleScrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Section id="final-cta" variant="dark" className="pt-8 pb-24 sm:pb-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-lime/25 bg-gradient-to-br from-charcoal-card via-charcoal-light to-charcoal-deep px-6 py-12 text-center shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pattern-grid-dark pointer-events-none absolute inset-0 opacity-60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-lime/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-3xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-offwhite sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                {finalCtaContent.title}
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {finalCtaContent.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  showArrow
                  onClick={handleScrollToContact}
                >
                  {finalCtaContent.primaryCta}
                </Button>

                {whatsappUrl ? (
                  <Button
                    variant="secondary"
                    size="lg"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("Contact", { source: "final_cta_whatsapp" })
                    }
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-lime" aria-hidden="true" />
                      <span>{finalCtaContent.secondaryCta}</span>
                    </span>
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="lg"
                    href={`mailto:${siteConfig.email}`}
                    onClick={() =>
                      trackEvent("Contact", { source: "final_cta_email" })
                    }
                  >
                    <span className="inline-flex items-center gap-2">
                      <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
                      <span>Email Our Team</span>
                    </span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export default FinalCta;
