import SectionTitle from './SectionTitle';
import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { getCapabilities, type Translate } from '../data/portfolio';
import CapabilityIcon from './CapabilityIcon';
import { Arrow, Star } from './PortfolioIcons';
import '../styles/technologies.css';

type Skill = ReturnType<typeof getCapabilities>[number];
const order = (i: number) => ({ '--i': i }) as CSSProperties;
const num = (i: number) => String(i + 1).padStart(2, '0');
export function Description({ skill }: { skill: Skill }) {
  return (
    <div className="tl-copy">
      <div>
        <h3>{skill.title}</h3>
        <p>{skill.statement}</p>
      </div>
      <ul className="tl-tools">
        {skill.tools.map((name, i) => (
          <li key={name} style={order(i)}>
            {name}
            {i < skill.tools.length - 1 && <Star className="tl-separator" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Dial({ active, step }: { active: number; step: number }) {
  return (
    <div className="tl-instrument" aria-hidden="true">
      <svg className="tl-ticks" viewBox="0 0 400 400" fill="none" stroke="currentColor">
        <circle cx="200" cy="200" r="158" strokeWidth=".8" opacity=".24" />
        {Array.from({ length: 96 }, (_, i) => (
          <path
            key={i}
            d={'M200 60v' + (i % 4 === 0 ? 13 : 6)}
            transform={'rotate(' + i * 3.75 + ' 200 200)'}
            opacity={i % 4 === 0 ? 0.8 : 0.32}
            strokeWidth={i % 4 === 0 ? 1.8 : 1.2}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <svg className="tl-needle" viewBox="0 0 400 400" style={order(step)}>
        <path
          d="M125 70A150 150 0 0 1 275 70"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M194 82L200 71 206 82Z" fill="currentColor" />
      </svg>
      <div className="o-symbol" key={active}>
        <CapabilityIcon index={active} />
      </div>
    </div>
  );
}

export function TechnologyNote({ t }: { t: Translate }) {
  return (
    <p className="tl-note">
      {t(
        'Uso IA para explorar alternativas y preparar pruebas. Antes de cada entrega, reviso el código y pruebo los recorridos de los usuarios.',
        'I use AI to explore alternatives and draft tests. Before each release, I review the code and test the main user flows.',
      )}
    </p>
  );
}

export default function Technologies({ t, children }: { t: Translate; children?: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  // Keep completed turns in the angle. Only the content index wraps.
  const [step, setStep] = useState(0);
  const skills = getCapabilities(t);
  const count = skills.length;
  const last = count - 1;
  const active = ((step % count) + count) % count;
  function select(index: number) {
    const delta = index - active;
    const distance = Math.abs(delta) > count / 2 ? delta - Math.sign(delta) * count : delta;
    setStep(step + distance);
  }
  return (
    <section ref={root} id="herramientas" className="tl tl-dial" aria-labelledby="tl-title">
      <div className="tl-stage">
        <div className="tl-head">
          <SectionTitle id="tl-title">{t('Tecnologías', 'Technologies')}</SectionTitle>
          {children}
        </div>
        <div className="tl-scene">
          <div
            className="tl-choices"
            role="group"
            aria-label={t('Áreas de desarrollo', 'Engineering skills')}
          >
            <Dial active={active} step={step} />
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
                  <CapabilityIcon index={i} />
                  <span className="o-sr-only">{skill.label}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="tl-info" id="tl-panel" aria-live="polite" aria-atomic="true">
            <div className="tl-index">
              <span>
                {num(active)} / {num(last)}
              </span>
              <strong>{skills[active].label}</strong>
              <button
                onClick={() => setStep((value) => value - 1)}
                aria-label={t('Área anterior', 'Previous area')}
              >
                <Arrow />
              </button>
              <button
                onClick={() => setStep((value) => value + 1)}
                aria-label={t('Área siguiente', 'Next area')}
              >
                <Arrow />
              </button>
            </div>
            <Description key={active} skill={skills[active]} />
          </div>
        </div>

        <TechnologyNote t={t} />
      </div>
    </section>
  );
}
