import { SITE } from './site';

let loader = null;

function loadCalendly() {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.Calendly) return Promise.resolve();
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(css);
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

/** Warm up the widget on hover/focus so the popup opens instantly. */
export function preloadCalendly() {
  loadCalendly().catch(() => {});
}

/** Opens the Calendly popup; falls back to a new tab if the widget can't load. */
export function openCalendly(event) {
  // Let modified clicks (new tab, etc.) behave like a normal link
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1)) return;
  event?.preventDefault();
  loadCalendly()
    .then(() => {
      window.Calendly.initPopupWidget({
        url: `${SITE.calendly}?hide_gdpr_banner=1&background_color=111113&text_color=efebe3&primary_color=e8b64c`,
      });
    })
    .catch(() => window.open(SITE.calendly, '_blank', 'noopener'));
}

export const calendlyLinkProps = {
  href: SITE.calendly,
  target: '_blank',
  rel: 'noopener',
  onClick: openCalendly,
  onMouseEnter: preloadCalendly,
  onFocus: preloadCalendly,
};
