import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { ConsentBanner } from './components/layout/ConsentBanner';
import { Home } from './pages/Home';
import { getUtmParams } from './lib/utm';

const Privacy = lazy(() =>
  import('./pages/Privacy').then((m) => ({ default: m.Privacy }))
);
const Terms = lazy(() =>
  import('./pages/Terms').then((m) => ({ default: m.Terms }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
);

function RouteFallback() {
  return (
    <div
      className="min-h-[60vh] bg-charcoal flex items-center justify-center"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="w-8 h-8 rounded-full border-2 border-white/15 border-t-lime animate-spin" />
    </div>
  );
}

export function App() {
  const location = useLocation();

  // Capture and persist UTM query params on route navigation
  useEffect(() => {
    getUtmParams();
  }, [location.pathname, location.search]);

  // Smooth scroll-to-hash handler with retry for lazy-loaded sections
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const targetId = location.hash.replace(/^#/, '');
    if (!targetId) return;

    let attempts = 0;
    const maxAttempts = 25;
    let timerId: number | undefined;
    let hasScrolled = false;
    let lastDocHeight = 0;

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      const isRealTarget = el !== null && el.getAttribute('aria-hidden') !== 'true';
      const hasPendingFallbacks =
        document.querySelector('main [aria-hidden="true"][id]') !== null;

      if (isRealTarget) {
        const currentDocHeight = document.documentElement.scrollHeight;
        if (!hasScrolled || Math.abs(currentDocHeight - lastDocHeight) > 24) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          hasScrolled = true;
          lastDocHeight = currentDocHeight;
        }
        if (!hasPendingFallbacks && attempts >= 2) {
          return;
        }
      }

      attempts += 1;
      if (attempts < maxAttempts) {
        timerId = window.setTimeout(tryScroll, 120);
      }
    };

    timerId = window.setTimeout(tryScroll, 50);

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [location.pathname, location.hash, location.key]);

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-offwhite font-sans antialiased selection:bg-lime/25 selection:text-offwhite">
      <Header />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <WhatsAppButton />
      <ConsentBanner />
    </div>
  );
}

export default App;
