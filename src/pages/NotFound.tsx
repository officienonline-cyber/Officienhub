import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Badge, Button, Container, Section } from '../components/ui';

export function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | Officien Hub</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <Section variant="dark" className="min-h-[70vh] flex items-center py-24 md:py-32">
        <Container className="max-w-2xl text-center">
          <Badge variant="lime" className="mb-6">
            404 Error
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-offwhite mb-5">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed mb-10">
            The link may be outdated or mistyped. Head back to the home page to explore our content, marketing, and AI automation services.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/" variant="primary" size="lg">
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              Back to Home
            </Button>
            <Link
              to="/#contact"
              className="inline-flex items-center px-6 py-3 rounded-full border border-white/15 text-sm font-medium text-offwhite hover:border-lime hover:text-lime transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}

export default NotFound;
