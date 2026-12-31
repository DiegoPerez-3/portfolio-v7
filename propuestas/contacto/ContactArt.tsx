import { useState } from 'react';
import type { Translate } from '../../src/data/portfolio';

export function Hello() {
  return (
    <div className="cl-hello" aria-hidden="true">
      <svg className="cl-portrait" viewBox="85 0 1440 1870">
        <g fill="none" stroke="white" strokeWidth="3" strokeLinejoin="round">
          <use href="#cuello" />
          <use href="#molde" />
          <use href="#contorno-cabeza" />
        </g>
        <use href="#cuerpo" />
        <use href="#cabeza" />
      </svg>
      <svg className="cl-bubble" viewBox="0 0 130 90">
        <path
          d="M7 36C7 13 33 4 63 4s61 8 61 32-25 36-57 36q-10 0-18-2L26 86l4-21Q7 56 7 36"
          fill="var(--peach)"
        />
        {[42, 65, 88].map((x) => (
          <circle key={x} cx={x} cy="37" r="6" fill="var(--ink)" />
        ))}
      </svg>
    </div>
  );
}

export function Flight({ t }: { t: Translate }) {
  const [takeoff, fly] = useState(0);
  return (
    <button
      className="cl-flight"
      type="button"
      onClick={() => fly((n) => n + 1)}
      aria-label={t('Hacer volar el avión de papel', 'Fly the paper airplane')}
    >
      <svg
        key={takeoff}
        viewBox="0 0 540 390"
        aria-hidden="true"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="cl-trail"
          d="M18 247C15 370 233 412 221 298S32 347 176 346Q249 346 307 214"
          stroke="var(--peach)"
          strokeWidth="4.5"
          strokeDasharray="10 14"
        />
        <g className="cl-glider">
          <g stroke="var(--ink)" strokeWidth="6">
            <path d="M111 113 486 36 374 291l-65-69-61 26-9-86Z" stroke="var(--paper)" strokeWidth="14" />
            <path d="m111 113 375-77-247 126Z" fill="var(--paper)" />
            <path d="M239 162 486 36 248 248Z" fill="var(--peach)" />
            <path d="m248 248 15-71 46 45Z" fill="#ab7458" />
            <path d="M263 177 486 36 374 291Z" fill="var(--paper)" />
          </g>
          <path d="m90 153 57-8m-70 39 108-19m-49 41 36-8" stroke="currentColor" strokeWidth="5" />
          <path d="m445 12 6-9m66 45 16 4m-31 21 13 12" stroke="var(--peach)" strokeWidth="6" />
        </g>
      </svg>
    </button>
  );
}
