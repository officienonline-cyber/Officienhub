import { useCallback, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MessageCircle } from 'lucide-react';
import { Container } from '../ui';
import { footerContent } from '../../content';
import { siteConfig } from '../../config/site';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const whatsappUrl = buildWhatsAppUrl();

  const handleHashLink = useCallback(
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const targetId = href.replace(/^\/?#/, '');
      if (location.pathname === '/') {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        navigate(`/#${targetId}`, { replace: true });
      } else {
        navigate(`/#${targetId}`);
      }
    },
    [location.pathname, navigate]
  );

  const connectLinks = [
    siteConfig.email.trim()
      ? {
          label: siteConfig.email,
          href: `mailto:${siteConfig.email}`,
          external: false,
          icon: 'mail' as const,
        }
      : null,
    whatsappUrl
      ? {
          label: 'WhatsApp',
          href: whatsappUrl,
          external: true,
          icon: 'whatsapp' as const,
        }
      : null,
    siteConfig.socials.instagram.trim()
      ? {
          label: 'Instagram',
          href: siteConfig.socials.instagram,
          external: true,
          icon: null,
        }
      : null,
    siteConfig.socials.linkedin.trim()
      ? {
          label: 'LinkedIn',
          href: siteConfig.socials.linkedin,
          external: true,
          icon: null,
        }
      : null,
    siteConfig.socials.x.trim()
      ? {
          label: 'X',
          href: siteConfig.socials.x,
          external: true,
          icon: null,
        }
      : null,
    siteConfig.socials.youtube.trim()
      ? {
          label: 'YouTube',
          href: siteConfig.socials.youtube,
          external: true,
          icon: null,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <footer className="bg-charcoal-deep border-t border-white/10 text-offwhite">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/#hero"
              onClick={handleHashLink('/#hero')}
              className="inline-flex items-baseline font-display text-2xl font-bold tracking-tight text-offwhite hover:opacity-90 transition-opacity"
            >
              <span>OFFICIEN HUB</span>
              <span className="text-lime">.</span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              {footerContent.tagline}
            </p>
            <p className="text-xs text-muted/80">{siteConfig.location}</p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-lime">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {footerContent.quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleHashLink(item.href)}
                    className="hover:text-offwhite transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-lime">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {footerContent.serviceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={handleHashLink(item.href)}
                    className="hover:text-offwhite transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-lime">
              Connect
            </h3>
            {connectLinks.length > 0 && (
              <ul className="space-y-2.5 text-sm text-muted">
                {connectLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 hover:text-offwhite transition-colors break-all"
                    >
                      {item.icon === 'mail' && (
                        <Mail className="w-4 h-4 text-lime shrink-0" aria-hidden="true" />
                      )}
                      {item.icon === 'whatsapp' && (
                        <MessageCircle
                          className="w-4 h-4 text-lime shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>{footerContent.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-offwhite transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-offwhite transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
