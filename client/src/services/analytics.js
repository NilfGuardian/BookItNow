const ANALYTICS_PROVIDER = import.meta.env.VITE_ANALYTICS_PROVIDER || 'none';
const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN || '';
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

const hasWindow = typeof window !== 'undefined';

const sendPlausiblePageView = (path) => {
  if (!hasWindow || !window.plausible || !PLAUSIBLE_DOMAIN) return;
  window.plausible('pageview', {
    u: `${window.location.origin}${path}`,
  });
};

const sendGaPageView = (path) => {
  if (!hasWindow || !window.gtag || !GA_MEASUREMENT_ID) return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: `${window.location.origin}${path}`,
    send_to: GA_MEASUREMENT_ID,
  });
};

export const trackPageView = (path) => {
  if (!hasWindow || !path) return;

  if (ANALYTICS_PROVIDER === 'plausible') {
    sendPlausiblePageView(path);
    return;
  }

  if (ANALYTICS_PROVIDER === 'ga4') {
    sendGaPageView(path);
  }
};
