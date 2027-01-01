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
import { motion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button, Container, Logo, StretchPill } from '../ui';
import { navCta, navItems } from '../../content';
import { cn } from '../../lib/cn';

const ContactModal = lazy(() =>
  import('./ContactModal').then((m) => ({ default: m.ContactModal }))
);

function extractSectionId(href: string): string {
  return href.replace(/^\/?#/, '');
}

/** Menu item to light up for sections that are not in the menu themselves. */
const SECTION_OWNER: Record<string, string> = {
  'trusted-by': 'hero',
  process: 'about',
  results: 'work',
  testimonials: 'pricing',
  contact: 'pricing',
};

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [hasLoadedContactModal, setHasLoadedContactModal] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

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

    // Whichever section crosses a line near the top third is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        // A menu click already chose the target; ignore what we scroll past.
        if (Date.now() < suppressHideUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(SECTION_OWNER[entry.target.id] ?? entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -64% 0px' }
    );

    const observeAll = () => {
      document
        .querySelectorAll('#main-content > section[id]')
        .forEach((el) => observer.observe(el));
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
      mutationObserver.observe(mainEl, { childList: true });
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
        setActiveSection(SECTION_OWNER[targetId] ?? targetId);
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
            ? 'bg-charcoal border-white/10 shadow-lg shadow-black/25'
            : 'bg-charcoal border-transparent'
        )}
      >
        <Container className="flex h-18 items-center justify-between gap-4">
          <a
            href="/#hero"
            onClick={handleHashClick('#hero')}
            aria-label="Officien Hub home"
            className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            <Logo size="md" />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="relative hidden lg:flex items-center gap-1" onPointerLeave={() => setHoveredSection(null)}>
            <StretchPill
              target={hoveredSection ?? (location.pathname === '/' ? activeSection || null : null)}
              className="bg-lime"
            />
            {navItems.map((item) => {
              const sectionId = extractSectionId(item.href);
              const isActive =
                location.pathname === '/' && activeSection === sectionId;
              const isLit = (hoveredSection ?? (isActive ? sectionId : null)) === sectionId;

              return (
                <a
                  key={item.href}
                  data-pill={sectionId}
                  onPointerEnter={(event) =>
                    event.pointerType === 'mouse' && setHoveredSection(sectionId)
                  }
                  href={`/${item.href}`}
                  onClick={handleHashClick(item.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300',
                    isLit ? 'text-charcoal' : 'text-offwhite/85'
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
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-charcoal-light text-offwhite hover:border-lime hover:text-lime transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
        {/* The signal line: how far along the page you are */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-lime"
        />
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
                  <Logo size="sm" />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-offwhite hover:border-lime hover:text-lime transition-colors cursor-pointer"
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
                        'stretch [--pull:1.02] px-4 py-3 rounded-xl font-display text-lg font-medium transition-colors flex items-center justify-between',
                        isActive
                          ? '[--fill:var(--color-lime)] text-charcoal'
                          : 'text-offwhite hover:[--fill:rgb(255_255_255/0.08)] active:[--fill:rgb(255_255_255/0.12)]'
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
