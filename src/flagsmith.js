import flagsmith from '@flagsmith/flagsmith';

export const VISITOR_ID_KEY = 'celebrate_visitor_id';
export const LOCAL_OVERRIDE_KEY = 'celebrate_cta_override';

export const CTA_TEXT_MAP = {
  control: 'Get started',
  benefit: 'Plan my celebration in 2 minutes',
};

/**
 * Get or create a stable anonymous visitor ID stored in localStorage.
 */
export function getOrCreateVisitorId() {
  if (typeof window === 'undefined') return 'server_placeholder';
  let id = localStorage.getItem(VISITOR_ID_KEY);
  if (!id) {
    id = 'anon_' + Math.random().toString(36).substring(2, 10) + '_' + Date.now().toString(36);
    localStorage.setItem(VISITOR_ID_KEY, id);
  }
  return id;
}

/**
 * Resolve the CTA variant from Flagsmith SDK with local fallback.
 * Checks cta_variant first, then show_demo_button.
 */
export function resolveCtaVariant() {
  // Check local test override first if present (useful for local verification)
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    const paramVariant = urlParams.get('variant');
    if (paramVariant === 'control' || paramVariant === 'benefit') {
      return paramVariant;
    }
    const localOverride = localStorage.getItem(LOCAL_OVERRIDE_KEY);
    if (localOverride === 'control' || localOverride === 'benefit') {
      return localOverride;
    }
  }

  try {
    const flagVal =
      flagsmith.getValue('cta_variant') ??
      flagsmith.getValue('show_demo_button') ??
      'control';

    if (typeof flagVal === 'string' && flagVal.toLowerCase() === 'benefit') {
      return 'benefit';
    }
    return 'control';
  } catch (err) {
    console.warn('[Flagsmith] Error reading flag, falling back to control:', err);
    return 'control';
  }
}

/**
 * Initialize Flagsmith SDK with visitor identity, event tracking, and default flags.
 */
export async function initFlagsmithSDK({ onFlagsChange } = {}) {
  const envKey = import.meta.env.VITE_FLAGSMITH_ENV_KEY;
  const visitorId = getOrCreateVisitorId();

  const defaultFlags = {
    cta_variant: {
      enabled: true,
      value: 'control',
    },
    show_demo_button: {
      enabled: true,
      value: 'control',
    },
  };

  if (!envKey) {
    console.info('[Flagsmith] No VITE_FLAGSMITH_ENV_KEY configured. Running with local defaultFlags (control).');
    try {
      await flagsmith.init({
        environmentID: 'local-placeholder',
        defaultFlags,
        preventFetch: true,
      });
    } catch {
      // safe fallback
    }
    return { flagsmith, visitorId, variant: resolveCtaVariant() };
  }

  try {
    await flagsmith.init({
      environmentID: envKey,
      identity: visitorId,
      defaultFlags,
      enableEvents: true,
      enableAnalytics: true,
      enableLogs: true,
      cacheFlags: false,
      onChange: (oldFlags, params) => {
        if (onFlagsChange) onFlagsChange(params);
      },
      onError: (err) => {
        console.warn('[Flagsmith] Init encountered an error; using safe fallback:', err);
      },
    });
  } catch (err) {
    console.warn('[Flagsmith] Exception during init; using safe fallback:', err);
  }

  return { flagsmith, visitorId, variant: resolveCtaVariant() };
}

/**
 * Track conversion / metric events via Flagsmith Experimentation SDK.
 */
export async function trackEvent(eventName, options = {}) {
  console.log(`[Flagsmith] Tracking event "${eventName}"`, options);
  try {
    if (flagsmith && typeof flagsmith.trackEvent === 'function') {
      flagsmith.trackEvent(eventName, options);
      if (typeof flagsmith.flushEvents === 'function') {
        await flagsmith.flushEvents();
      }
      return true;
    }
  } catch (err) {
    console.warn(`[Flagsmith] Error sending event "${eventName}":`, err);
  }
  return false;
}

export { flagsmith };
