import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { Badge, Container, Section } from '../components/ui';
import { siteConfig } from '../config/site';

export function Privacy() {
  const canonicalUrl = `${siteConfig.url.replace(/\/$/, '')}/privacy`;

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Officien Hub</title>
        <meta
          name="description"
          content="Privacy Policy for Officien Hub explaining how inquiry data is collected, used, protected, and managed under India's Digital Personal Data Protection (DPDP) Act, 2023."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Privacy Policy | Officien Hub" />
        <meta
          property="og:description"
          content="How Officien Hub collects, uses, and protects your inquiry data under the DPDP Act, 2023."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="theme-color" content="#151815" />
      </Helmet>

      <Section variant="dark" className="py-16 md:py-24">
        <Container className="max-w-3xl">
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-lime transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Home
            </Link>

            <div className="mb-4">
              <Badge variant="lime" className="inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                Draft: have a lawyer review before launch
              </Badge>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-offwhite mb-3">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted">
              Last updated: December 2026 &middot; {siteConfig.legalName}, {siteConfig.location}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 sm:p-5 mb-10 text-sm text-offwhite/90">
            <strong className="font-semibold text-amber-300">Legal Review Notice:</strong>{' '}
            Draft: have a lawyer review before launch. This document is a baseline template prepared for {siteConfig.name} and should be reviewed by qualified legal counsel before commercial reliance.
          </div>

          <div className="space-y-8 text-sm sm:text-base text-muted leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                1. Overview &amp; Scope
              </h2>
              <p>
                {siteConfig.legalName} (&ldquo;Officien Hub&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), operating from {siteConfig.location}, respects your privacy and is committed to protecting personal data shared through our website ({siteConfig.url}) and project inquiry channels.
              </p>
              <p>
                This policy is aligned with applicable Indian data protection standards, including India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                2. Information We Collect
              </h2>
              <p>When you submit our project inquiry or strategy call form, we collect the information you voluntarily provide:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Full name and business or brand name</li>
                <li>Email address and phone or WhatsApp number</li>
                <li>Website URL or Instagram handle</li>
                <li>Industry, selected services, monthly budget range, package interest, and project details</li>
                <li>Basic technical context such as the page path and marketing attribution parameters (UTM tags)</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                3. Why We Collect This Data
              </h2>
              <p>We process your inquiry information solely for legitimate business communication:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>To review your requirements and respond to your project inquiry</li>
                <li>To prepare tailored strategy proposals, timelines, and pricing quotes</li>
                <li>To communicate with you via email or WhatsApp regarding your request</li>
                <li>To protect our inquiry form from automated spam and abuse</li>
              </ul>
              <p>We do not sell, rent, or trade your personal contact details to third-party data brokers.</p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                4. Cookies &amp; Analytics Consent
              </h2>
              <p>
                Optional analytics and advertising measurement scripts (such as Google Analytics 4 and Meta Pixel, when configured) remain disabled until you actively click &ldquo;Accept&rdquo; in our consent banner. If you decline, no optional tracking scripts are loaded.
              </p>
              <p>
                You may clear your browser storage or cookies at any time to reset your consent preference.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                5. Data Storage &amp; Retention
              </h2>
              <p>
                Inquiry submissions are stored in access-restricted infrastructure and delivered to our team inbox so we can follow up on your request. We retain inquiry records only for as long as needed to evaluate potential work, maintain active client relationships, or satisfy legal and accounting obligations.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                6. Your Rights Under the DPDP Act, 2023
              </h2>
              <p>
                Under India&apos;s Digital Personal Data Protection (DPDP) Act, 2023, as a Data Principal you have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Request access to a summary of the personal data we hold about you</li>
                <li>Request correction, completion, or updating of inaccurate personal data</li>
                <li>Request erasure of your personal data when it is no longer necessary for the purpose collected</li>
                <li>Withdraw consent for optional analytics or future communications</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                7. Contact for Data Requests &amp; Grievances
              </h2>
              <p>
                To request access, correction, or deletion of your inquiry data, or to raise any privacy concern, please email us at{' '}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-lime hover:text-lime-hover underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}

export default Privacy;
