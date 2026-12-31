import { useEffect, useRef, useState } from 'react';
import artwork from '../assets/retrato/diego.svg?raw';
import { trackPlanetPointer } from '../scripts/planet-pointer';
import type { Translate } from '../data/portfolio';

// The SVG is a local asset. Inline paths let the pupils and lids move independently.
const portrait = { __html: artwork };

type Props = { paused: boolean; t: Translate };

export default function PlanetHero({ paused, t }: Props) {
  const root = useRef<HTMLElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const [smiling, setSmiling] = useState(false);
  const smileTimer = useRef<number | undefined>(undefined);

  function smile() {
    window.clearTimeout(smileTimer.current);
    setSmiling(true);
    smileTimer.current = window.setTimeout(() => setSmiling(false), 930);
  }

  useEffect(() => () => window.clearTimeout(smileTimer.current), []);

  useEffect(() => {
    if (!paused && root.current && light.current) return trackPlanetPointer(root.current, light.current);
  }, [paused]);

  return (
    <>
      <div className="carbon-backdrop" aria-hidden="true">
        <div className="planet-light" ref={light} />
      </div>
      <section
        className="planet-hero carbon-hero orbit-animated"
        ref={root}
        id="inicio"
        aria-labelledby="hero-title"
      >
        <div className="carbon-name" aria-hidden="true">
          {Array.from('DiegoJP', (letter, i) => (
            <span key={letter} style={{ animationDelay: i * 48 + 'ms' }}>
              <span>{letter}</span>
            </span>
          ))}
        </div>
        <div className="planet-person" data-smiling={smiling}>
          <div className="carbon-portrait">
            <div className="carbon-art" aria-hidden="true" dangerouslySetInnerHTML={portrait} />
            <button
              type="button"
              className="carbon-face"
              aria-label={t('Hacer sonreír a Diego', 'Make Diego smile')}
              onClick={smile}
            />
            <svg className="carbon-marks" viewBox="0 0 130 108" aria-hidden="true">
              <path d="M15 80Q11 58 18 28M46 80Q61 39 72 18M72 93Q95 76 117 74" />
            </svg>
          </div>
        </div>
        <h1 className="carbon-role" id="hero-title">
          <span className="o-sr-only">DiegoJP · </span>
          {t('Desarrollador', 'Full Stack')} <span>{t('Full Stack', 'Developer')}</span>
        </h1>
      </section>
    </>
  );
}
