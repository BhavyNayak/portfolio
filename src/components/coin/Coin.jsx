import React from 'react';

const EDGE_LAYERS = 18;
const THICKNESS = 18;

function RingText({ id, text }) {
  return (
    <svg className="coin-ring-text" viewBox="0 0 360 360" aria-hidden="true">
      <defs>
        <path id={id} d="M180,180 m-147,0 a147,147 0 1,1 294,0 a147,147 0 1,1 -294,0" />
      </defs>
      <text>
        <textPath href={`#${id}`} textLength="915" lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

/** Pure-CSS 3D coin (no WebGL): two faces + stacked edge discs for thickness. */
export default function Coin({ coinRef }) {
  return (
    <div className="coin" ref={coinRef}>
      {Array.from({ length: EDGE_LAYERS }, (_, i) => (
        <div
          key={i}
          className="coin-edge"
          style={{ transform: `translateZ(${((i - (EDGE_LAYERS - 1) / 2) * THICKNESS) / EDGE_LAYERS}px)` }}
        />
      ))}

      <div className="coin-face coin-front">
        <RingText id="coin-ring-front" text="BHAVY NAYAK • FULL-STACK ENGINEER • AI AUTOMATION • " />
        <div className="coin-sheen" aria-hidden="true" />
        <div className="coin-inner">
          <span className="coin-mono" style={{ fontSize: 132 }}>BN</span>
        </div>
      </div>

      <div className="coin-face coin-back">
        <RingText id="coin-ring-back" text="BUILD • SHIP • SCALE • AHMEDABAD, INDIA • SINCE 2024 • " />
        <div className="coin-sheen" aria-hidden="true" />
        <div className="coin-inner">
          <div className="flex flex-col items-center gap-2">
            <span className="coin-mono" style={{ fontSize: 96 }}>&lt;/&gt;</span>
            <span className="coin-mono" style={{ fontSize: 18, letterSpacing: '0.3em' }}>HIRE&nbsp;ME</span>
          </div>
        </div>
      </div>
    </div>
  );
}
