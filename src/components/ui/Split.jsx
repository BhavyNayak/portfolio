import React from 'react';

/** Letters wrapped for a masked rise animation (`.split-line > .char`). */
export function SplitChars({ text, className = '', offset = 0 }) {
  return (
    <span className={`split-line ${className}`}>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="char" style={{ '--i': i + offset }}>
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

/** Heading whose words rise in on scroll (handled globally via `[data-split]`). */
export function SplitHeading({ as: Tag = 'h2', text, className = '', accent = [], id }) {
  const words = text.split(' ');
  return (
    <Tag id={id} className={className} data-split="">
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="split-line">
            <span className={`word ${accent.includes(w) ? 'text-gold' : ''}`} style={{ '--wi': i }}>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/** Paragraph whose words light up as you scroll (handled globally via `[data-words]`). */
export function ScrollWords({ text, className = '', accent = [] }) {
  const words = text.split(' ');
  return (
    <p className={className} data-words="">
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className={`w ${accent.some((a) => w.startsWith(a)) ? 'text-gold' : ''}`}>{w}</span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </p>
  );
}
