import { SITE } from './site';

let loader = null;

/** Loads Calendly's widget script once (only when someone actually wants to book). */
export function loadCalendly() {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.Calendly) return Promise.resolve();
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loader = null;
      reject(new Error('Calendly failed to load'));
    };
    document.head.appendChild(s);
  });
  return loader;
}

export const CALENDLY_EMBED_URL =
  `${SITE.calendly}?hide_event_type_details=1&hide_gdpr_banner=1` +
  '&background_color=111113&text_color=efebe3&primary_color=e8b64c';

/** Warm up the widget on hover/focus so the booking modal fills instantly. */
export function preloadCalendly() {
  loadCalendly().catch(() => {});
}

/** Opens the custom booking modal (see BookingModal.jsx). */
export function openCalendly(event) {
  // Let modified clicks (new tab, etc.) behave like a normal link
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1)) return;
  event?.preventDefault();
  window.dispatchEvent(new CustomEvent('booking:open'));
}

export const calendlyLinkProps = {
  href: SITE.calendly,
  target: '_blank',
  rel: 'noopener',
  onClick: openCalendly,
  onMouseEnter: preloadCalendly,
  onFocus: preloadCalendly,
};
