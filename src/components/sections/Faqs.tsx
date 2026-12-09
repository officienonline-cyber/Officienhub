import { Helmet } from "react-helmet-async";
import { faqs, faqsHeading } from "../../content";
import { Accordion, Container, Reveal, Section, SectionHeading } from "../ui";

export function Faqs() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <Section id="faqs" variant="dark" className="border-t border-white/5">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading
                eyebrow={faqsHeading.eyebrow}
                title={faqsHeading.title}
                description={faqsHeading.description}
              />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <Accordion items={faqs} variant="dark" />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default Faqs;
