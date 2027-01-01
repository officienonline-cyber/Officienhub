import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { Badge, Container, Section } from '../components/ui';
import { siteConfig } from '../config/site';

export function Terms() {
  const canonicalUrl = `${siteConfig.url.replace(/\/$/, '')}/terms`;

  return (
    <>
      <Helmet>
        <title>Terms &amp; Conditions | Officien Hub</title>
        <meta
          name="description"
          content="Terms and Conditions governing website usage, agency proposals, intellectual property, third-party platform exclusions, and jurisdiction for Officien Hub in Rajkot, Gujarat, India."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Terms & Conditions | Officien Hub" />
        <meta
          property="og:description"
          content="Terms and Conditions for Officien Hub services, proposals, IP, and jurisdiction."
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
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-muted">
              Last updated: December 2026 &middot; {siteConfig.legalName}, {siteConfig.location}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 sm:p-5 mb-10 text-sm text-offwhite/90">
            <strong className="font-semibold text-amber-300">Legal Review Notice:</strong>{' '}
            Draft: have a lawyer review before launch. These terms are an initial draft for {siteConfig.name} and must be reviewed by qualified legal counsel before formal client execution.
          </div>

          <div className="space-y-8 text-sm sm:text-base text-muted leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                1. Agency Scope &amp; Proposals
              </h2>
              <p>
                {siteConfig.legalName} provides social media management, short-form and brand content creation, UGC ad creative, AI workflow automation and AI agents, digital marketing, YouTube management, website and automation maintenance, personal branding, and website/SEO services.
              </p>
              <p>
                Information on this website is for general informational purposes and does not constitute a binding offer. Specific deliverables, revision rounds, timelines, and fees are governed by the written proposal or statement of work agreed between {siteConfig.legalName} and the client.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                2. Invoicing, Taxes &amp; Exclusions
              </h2>
              <p>
                Retainer and project invoices are payable according to the billing schedule specified in your written proposal. Unless explicitly stated otherwise in writing, quoted agency fees exclude applicable GST, paid media ad spend, UGC creator/talent fees, stock licensing, and third-party software or API subscriptions.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                3. Client Assets &amp; Intellectual Property
              </h2>
              <p>
                Clients retain full ownership of their pre-existing brand assets, trademarks, footage, and product materials supplied to us. Upon receipt of full payment for the applicable deliverables, rights to final approved creative assets produced specifically for the client transfer as outlined in the service agreement. {siteConfig.legalName} retains ownership of its proprietary workflows, automation templates, scripts, and internal tooling.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                4. No Guaranteed Results
              </h2>
              <p>
                While we apply disciplined strategy, creative execution, and optimization, digital marketing and organic content performance depend on market demand, product-market fit, ad budgets, seasonality, and third-party platform algorithms. Accordingly, {siteConfig.legalName} does not guarantee specific follower counts, viral reach, lead volume, or revenue outcomes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                5. Third-Party Platforms &amp; Software
              </h2>
              <p>
                Campaigns and automations rely on external platforms (such as Meta, Google, WhatsApp Business APIs, CRM tools, and AI providers). We are not responsible for platform outages, policy updates, ad account reviews, or pricing changes enforced by third-party vendors.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                6. Governing Law &amp; Jurisdiction
              </h2>
              <p>
                These Terms &amp; Conditions are governed by the laws of India. Any disputes arising out of or relating to website use or agency services shall be subject to the exclusive jurisdiction of the competent courts in Rajkot, Gujarat, India.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-offwhite">
                7. Contact
              </h2>
              <p>
                Questions regarding these Terms &amp; Conditions can be sent to{' '}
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

export default Terms;
