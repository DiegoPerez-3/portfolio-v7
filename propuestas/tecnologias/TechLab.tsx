import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { getCapabilities, type Translate } from '../../src/data/portfolio';
import CapabilityIcon from '../../src/components/CapabilityIcon';
import Technologies, { Description, TechnologyNote } from '../../src/components/Technologies';
import Trace from '../../src/components/Trace';

export const techLayouts = ['dial', 'teclas', 'trazo'] as const;
export type TechLayout = (typeof techLayouts)[number];
type Props = {
  layout: TechLayout;
  changeLayout: (layout: TechLayout) => void;
  t: Translate;
  paused: boolean;
};

const keys = 'QWERTY';
const order = (i: number) => ({ '--i': i }) as CSSProperties;
const num = (i: number) => String(i + 1).padStart(2, '0');

export default function TechLab({ layout, changeLayout, t, paused }: Props) {
  const root = useRef<HTMLElement>(null);
  const [active, select] = useState(0);
  const skills = getCapabilities(t);
  const last = skills.length - 1;
  function choose(next: TechLayout) {
    if (layout === next) return;
    select(0);
    changeLayout(next);
    history.replaceState(null, '', '../' + next + t('', '-en') + '/#herramientas');
    document.getElementById('herramientas')?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }

  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.shiftKey ||
        e.repeat ||
        document.querySelector('dialog[open], :popover-open') ||
        (e.target instanceof HTMLElement && e.target.closest('input,textarea,select,[contenteditable]'))
      )
        return;
      const rect = document.getElementById('herramientas')!.getBoundingClientRect();
      if (rect.top > innerHeight / 2 || rect.bottom < innerHeight / 2) return;
      const next = techLayouts[Number(e.key) - 1];
      if (next) choose(next);
      const i = keys.indexOf(e.key.toUpperCase());
      if (layout === 'teclas' && i >= 0) select(i);
    }
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  }, [layout, t]);

  useEffect(() => {
    if (layout !== 'teclas' || !root.current) return;
    const stage = root.current.querySelector('.tl-stage')!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        stage.classList.add('tl-ready');
        observer.disconnect();
      }
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [layout]);
  const controls = (
    <div className="tl-switch" role="group" aria-label={t('Comparar propuestas', 'Compare layouts')}>
      {techLayouts.map((name, i) => (
        <button key={name} aria-pressed={name === layout} onClick={() => choose(name)}>
          <span>{i + 1}</span> {name}
        </button>
      ))}
    </div>
  );
  if (layout === 'dial') return <Technologies t={t}>{controls}</Technologies>;
  return (
    <section ref={root} id="herramientas" className={'tl tl-' + layout} aria-labelledby="tl-title">
      <div className="tl-stage">
        <div className="tl-head">
          <h2 id="tl-title">{t('Tecnologías', 'Technologies')}</h2>
          {controls}
        </div>
        {layout === 'trazo' ? (
          <Trace
            paused={paused}
            items={skills.map((skill, i) => ({
              key: skill.label,
              symbol: <CapabilityIcon index={i} />,
              content: (
                <>
                  <span>
                    {num(i)} <b /> {skill.label}
                  </span>
                  <Description skill={skill} />
                </>
              ),
            }))}
          />
        ) : (
          <div className="tl-scene">
            <div
              className="tl-choices"
              role="group"
              aria-label={t('Áreas de desarrollo', 'Engineering skills')}
            >
              {skills.map((skill, i) => (
                <button
                  key={skill.label}
                  className="tl-choice"
                  style={order(i)}
                  aria-pressed={i === active}
                  aria-controls="tl-panel"
                  title={skill.label}
                  onClick={() => select(i)}
                  onKeyDown={(e) => {
                    let next = i;
                    if (e.key === 'ArrowRight') next = (i + 1) % skills.length;
                    else if (e.key === 'ArrowLeft') next = (i + last) % skills.length;
                    else if (e.key === 'Home') next = 0;
                    else if (e.key === 'End') next = last;
                    else return;
                    e.preventDefault();
                    select(next);
                    root.current
                      ?.querySelectorAll<HTMLButtonElement>('.tl-choice')
                      [next].focus({ preventScroll: true });
                  }}
                >
                  <span className="tl-face">
                    {layout === 'teclas' && <small aria-hidden="true">{keys[i]}</small>}
                    <CapabilityIcon index={i} />
                    <span className="tl-key-label">{skill.label}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="tl-info" id="tl-panel" aria-live="polite" aria-atomic="true">
              <Description key={active} skill={skills[active]} />
            </div>
          </div>
        )}
        <TechnologyNote t={t} />
      </div>
    </section>
  );
}
