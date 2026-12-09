import { lazy, Suspense, useCallback, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { TrustedBy } from '../components/sections/TrustedBy';
import { About } from '../components/sections/About';
import { Services } from '../components/sections/Services';
import { Process } from '../components/sections/Process';
import { siteConfig } from '../config/site';

const Work = lazy(() =>
  import('../components/sections/Work').then((m) => ({ default: m.Work }))
);
const Results = lazy(() =>
  import('../components/sections/Results').then((m) => ({ default: m.Results }))
);
const Pricing = lazy(() =>
  import('../components/sections/Pricing').then((m) => ({ default: m.Pricing }))
);
const Testimonials = lazy(() =>
  import('../components/sections/Testimonials').then((m) => ({
    default: m.Testimonials,
  }))
);
const Contact = lazy(() =>
  import('../components/sections/Contact').then((m) => ({ default: m.Contact }))
);
const Faqs = lazy(() =>
  import('../components/sections/Faqs').then((m) => ({ default: m.Faqs }))
);
const FinalCta = lazy(() =>
  import('../components/sections/FinalCta').then((m) => ({ default: m.FinalCta }))
);

function SectionFallback({ id, light = false }: { id: string; light?: boolean }) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className={
        light ? 'min-h-[320px] bg-offwhite' : 'min-h-[280px] bg-charcoal'
      }
    />
  );
}

export function Home() {
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(
    undefined
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (service: string) => {
      setPreselectedService(service);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleSelectPackage = useCallback(
    (tier: { id: string; name: string; preselectService: string }) => {
      setSelectedPackage(tier.name);
      setPreselectedService(tier.preselectService);
      scrollToContact();
    },
    [scrollToContact]
  );

  const siteUrl = siteConfig.url.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/`;
  const ogImageUrl = `${siteUrl}/og-image.png`;
  const sameAs = Object.values(siteConfig.socials).filter((val) =>
    Boolean(val.trim())
  );

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    url: canonicalUrl,
    logo: `${siteUrl}/favicon.svg`,
    image: ogImageUrl,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rajkot',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    areaServed: [...siteConfig.areaServed],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const title = 'Officien Hub — AI-Powered Content, Marketing & Automation Agency';
  const description =
    'Officien Hub is an AI-powered content creation, social media marketing, performance ads, and workflow automation agency based in Rajkot, Gujarat, serving ambitious brands across India and globally.';

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="theme-color" content="#151815" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteConfig.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Officien Hub — AI-powered content, marketing and automation agency" />
        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImageUrl} />

        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      </Helmet>

      {/* 12 sections in exact order */}
      <Hero />
      <TrustedBy />
      <About />
      <Services onSelectService={handleSelectService} />
      <Process />

      <Suspense fallback={<SectionFallback id="work" />}>
        <Work />
      </Suspense>

      <Suspense fallback={<SectionFallback id="results" />}>
        <Results />
      </Suspense>

      <Suspense fallback={<SectionFallback id="pricing" light />}>
        <Pricing
          selectedPackage={selectedPackage}
          onSelectPackage={handleSelectPackage}
        />
      </Suspense>

      <Suspense fallback={<div id="testimonials" aria-hidden="true" />}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<SectionFallback id="contact" />}>
        <Contact
          selectedPackage={selectedPackage}
          preselectedService={preselectedService}
          onClearPackage={() => setSelectedPackage(undefined)}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback id="faqs" />}>
        <Faqs />
      </Suspense>

      <Suspense fallback={<SectionFallback id="final-cta" />}>
        <FinalCta />
      </Suspense>
    </>
  );
}

export default Home;
