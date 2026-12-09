import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button, Container, Logo } from '../ui';
import { navCta, navItems } from '../../content';
import { cn } from '../../lib/cn';

const ContactModal = lazy(() =>
  import('./ContactModal').then((m) => ({ default: m.ContactModal }))
);

function extractSectionId(href: string): string {
  return href.replace(/^\/?#/, '');
}

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [hasLoadedContactModal, setHasLoadedContactModal] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const lastScrollY = useRef(0);
  const suppressHideUntilRef = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasMobileOpen = useRef(false);

  // Keep header visible when navigating via hash links
  useEffect(() => {
    if (location.hash) {
      suppressHideUntilRef.current = Date.now() + 1400;
      setHeaderHidden(false);
    }
  }, [location.pathname, location.hash, location.key]);

  // Subtle hide-on-scroll-down / show-on-scroll-up (never hide during nav smooth scroll)
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 16);

      if (
        mobileOpen ||
        contactOpen ||
        currentY < 80 ||
        Date.now() < suppressHideUntilRef.current
      ) {
        setHeaderHidden(false);
      } else if (currentY > lastScrollY.current + 8) {
        setHeaderHidden(true);
      } else if (currentY < lastScrollY.current - 8) {
        setHeaderHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen, contactOpen]);

  // Active-section highlighting via IntersectionObserver when on '/'
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = navItems.map((item) => extractSectionId(item.href));
    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size > 0) {
          let bestId = '';
          let bestRatio = -1;
          for (const id of sectionIds) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) {
            setActiveSection(bestId);
          }
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    const observeAll = () => {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
        }
      }
    };

    observeAll();

    // Re-observe when lazy-loaded sections mount inside <main>
    const mainEl = document.getElementById('main-content');
    const mutationObserver = mainEl
      ? new MutationObserver(() => {
          observeAll();
        })
      : null;

    if (mainEl && mutationObserver) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, [location.pathname]);

  // Mobile drawer: lock body scroll, focus trap, ESC to close, restore focus
  useEffect(() => {
    if (!mobileOpen) {
      if (wasMobileOpen.current) {
        wasMobileOpen.current = false;
        menuButtonRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    wasMobileOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleHashClick = useCallback(
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setMobileOpen(false);
      suppressHideUntilRef.current = Date.now() + 1400;
      setHeaderHidden(false);

      const targetId = extractSectionId(href);
      if (location.pathname === '/') {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setActiveSection(targetId);
        navigate(`/#${targetId}`, { replace: true });
      } else {
        navigate(`/#${targetId}`);
      }
    },
    [location.pathname, navigate]
  );

  const handleOpenContactModal = useCallback(() => {
    setMobileOpen(false);
    setHasLoadedContactModal(true);
    setContactOpen(true);
    setHeaderHidden(false);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300 border-b',
          headerHidden ? '-translate-y-full' : 'translate-y-0',
          scrolled
            ? 'bg-charcoal/90 backdrop-blur-md border-white/10 shadow-lg shadow-black/25'
            : 'bg-charcoal/75 backdrop-blur-sm border-white/5'
        )}
      >
        <Container className="flex h-18 items-center justify-between gap-4">
          <a
            href="/#hero"
            onClick={handleHashClick('#hero')}
            aria-label="Officien Hub home"
            className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            <Logo size="md" showDot />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const sectionId = extractSectionId(item.href);
              const isActive =
                location.pathname === '/' && activeSection === sectionId;

              return (
                <a
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={handleHashClick(item.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors',
                    isActive
                      ? 'text-lime bg-white/5'
                      : 'text-offwhite/80 hover:text-offwhite hover:bg-white/5'
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button
                type="button"
                onClick={handleOpenContactModal}
                variant="primary"
                size="sm"
                showArrow
              >
                {navCta.label}
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-charcoal-light text-offwhite hover:border-lime hover:text-lime transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />

          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-charcoal-light border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <a
                  href="/#hero"
                  onClick={handleHashClick('#hero')}
                  aria-label="Officien Hub home"
                >
                  <Logo size="sm" showDot />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-offwhite hover:border-lime hover:text-lime transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const sectionId = extractSectionId(item.href);
                  const isActive =
                    location.pathname === '/' && activeSection === sectionId;

                  return (
                    <a
                      key={item.href}
                      href={`/${item.href}`}
                      onClick={handleHashClick(item.href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'px-4 py-3 rounded-xl font-display text-base font-medium transition-colors flex items-center justify-between',
                        isActive
                          ? 'bg-lime/15 text-lime border border-lime/30'
                          : 'text-offwhite hover:bg-white/5 hover:text-lime'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="w-2 h-2 rounded-full bg-lime"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10">
              <Button
                type="button"
                onClick={handleOpenContactModal}
                variant="primary"
                size="md"
                showArrow
                className="w-full justify-center"
              >
                {navCta.label}
              </Button>
            </div>
          </div>
        </div>
      )}

      {hasLoadedContactModal && (
        <Suspense fallback={null}>
          <ContactModal
            open={contactOpen}
            onClose={() => setContactOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}

export default Header;
