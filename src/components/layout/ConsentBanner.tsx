import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui';
import { siteConfig } from '../../config/site';
import {
  hasConsentChoice,
  initAnalyticsIfConsented,
  setConsent,
} from '../../lib/analytics';

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    initAnalyticsIfConsented();
    // Only ask for consent when there is actually something to consent to.
    const { gaId, metaPixelId } = siteConfig.analytics;
    if ((gaId || metaPixelId) && !hasConsentChoice()) {
      setVisible(true);
    }
  }, []);

  if (!visible) {
    return null;
  }

  const handleChoice = (accepted: boolean) => {
    setConsent(accepted);
    setVisible(false);
  };

  return (
    <aside
      role="region"
      aria-label="Cookie and analytics consent"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-30 rounded-2xl border border-white/15 bg-charcoal-card/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl shadow-black/60"
    >
      <div className="space-y-3">
        <p className="font-display text-sm font-semibold text-offwhite">
          Analytics &amp; Cookie Preferences
        </p>
        <p className="text-xs sm:text-sm text-muted leading-relaxed">
          We only load optional analytics cookies (GA4 / Meta Pixel) if you choose to accept them. Read our{' '}
          <Link
            to="/privacy"
            className="text-lime hover:text-lime-hover underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => handleChoice(true)}
          >
            Accept
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleChoice(false)}
          >
            Decline
          </Button>
        </div>
      </div>
    </aside>
  );
}

export default ConsentBanner;
