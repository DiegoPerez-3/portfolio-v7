import { useEffect, useState } from 'react';
import { getEducation, type Translate } from '../../src/data/portfolio';
import Education, {
  EducationSection,
  StudyText,
  Diploma,
  type Certificate,
} from '../../src/components/Education';
import { StudyArt } from '../../src/components/StudyArt';
import { Stamp } from './StudyArt';
export const educationLayouts = ['carpeta', 'sellos', 'apuntes'] as const;
export type EducationLayout = (typeof educationLayouts)[number];
type Props = {
  layout: EducationLayout;
  changeLayout: (name: EducationLayout) => void;
  t: Translate;
  certificate: Certificate;
};
type Study = ReturnType<typeof getEducation>[number];
function Stamps({ items, certificate, t }: { items: Study[]; certificate: Certificate; t: Translate }) {
  const [active, select] = useState(0);
  const labels = ['Coderhouse', t('Mecánica', 'Mechanics'), t('Geología', 'Geology')];
  return (
    <>
      <div className="ed-stamps" role="group" aria-label={t('Estudios', 'Studies')}>
        {items.map((study, i) => (
          <button
            key={study.organization}
            aria-pressed={active === i}
            aria-controls="ed-selection"
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
              e.preventDefault();
              const next = (i + items.length + (e.key === 'ArrowLeft' ? -1 : 1)) % items.length;
              select(next);
              e.currentTarget.parentElement?.querySelectorAll('button')[next].focus({ preventScroll: true });
            }}
          >
            <Stamp index={i} label={labels[i]} />
          </button>
        ))}
      </div>
      <div id="ed-selection" aria-live="polite">
        <StudyText key={active} study={items[active]} t={t} certificate={certificate} />
      </div>
    </>
  );
}

export default function EducationLab({ layout, changeLayout, t, certificate }: Props) {
  const items = getEducation(t);
  const choose = (name: EducationLayout) => {
    if (name === layout) return;
    changeLayout(name);
    history.replaceState(null, '', '../' + name + t('', '-en') + '/#formacion');
    const section = document.getElementById('formacion')!;
    if (section.getBoundingClientRect().top < -40)
      section.scrollIntoView({ behavior: 'instant', block: 'start' });
  };

  useEffect(() => {
    const root = document.getElementById('formacion')!;
    function keydown(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.repeat ||
        document.querySelector('dialog[open], :popover-open') ||
        (e.target instanceof HTMLElement && e.target.closest('input,textarea,select,[contenteditable]'))
      )
        return;
      const box = root.getBoundingClientRect();
      const name = educationLayouts[Number(e.key) - 1];
      if (name && box.top < innerHeight / 2 && box.bottom > innerHeight / 2) choose(name);
    }
    window.addEventListener('keydown', keydown);
    return () => {
      window.removeEventListener('keydown', keydown);
    };
  }, [layout, t]);

  const controls = (
    <div className="ed-switch" role="group" aria-label={t('Comparar propuestas', 'Compare layouts')}>
      {educationLayouts.map((name, i) => (
        <button key={name} aria-pressed={name === layout} onClick={() => choose(name)}>
          <span>{i + 1}</span> {name}
        </button>
      ))}
    </div>
  );
  if (layout === 'carpeta') return <Education t={t} certificate={certificate} controls={controls} />;
  return (
    <EducationSection layout={layout} t={t} controls={controls}>
      {layout === 'sellos' ? (
        <Stamps items={items} t={t} certificate={certificate} />
      ) : (
        items.map((study, i) => (
          <article className="ed-entry" key={study.organization}>
            <div className="ed-sketch" aria-hidden="true">
              <StudyArt index={i} />
              <svg
                viewBox="0 0 128 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              >
                <path pathLength="1" d="M4 15Q55 0 121 8L29 21Q68 16 107 19" />
              </svg>
            </div>
            <StudyText study={study} t={t} certificate={certificate} />
            {study.credential && <Diploma t={t} certificate={certificate} />}
          </article>
        ))
      )}
    </EducationSection>
  );
}
