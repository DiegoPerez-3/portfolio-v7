import SectionTitle from './SectionTitle';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { getEducation, type Translate } from '../data/portfolio';
import { Arrow } from './PortfolioIcons';
import { Ribbon, StudyArt } from './StudyArt';
import '../styles/education.css';

export type Certificate = { src: string; pdf: string; width: number; height: number };
type Study = ReturnType<typeof getEducation>[number];
type StudyProps = { study: Study; t: Translate; certificate: Certificate };

export function StudyText({ study, t, certificate }: StudyProps) {
  return (
    <div className="ed-text">
      <p className="ed-meta">
        {[study.organization, study.duration, study.date].filter(Boolean).join(' · ')}
      </p>
      <h3>{study.role}</h3>
      <div className="ed-summary">
        <p>{study.description}</p>
        {study.credential && (
          <div className="ed-links">
            <a className="o-link" href={study.credential} target="_blank" rel="noopener noreferrer">
              {t('Ver credencial en POK', 'View credential on POK')} <Arrow diagonal />
            </a>
            <a className="o-link" href={certificate.pdf} download="Diego-Perez-Coderhouse.pdf">
              {t('Descargar PDF', 'Download PDF')} <Arrow down />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export function Diploma({
  t,
  certificate,
  folder = false,
}: {
  t: Translate;
  certificate: Certificate;
  folder?: boolean;
}) {
  return (
    <a
      className={folder ? 'ed-folder' : 'ed-pinned'}
      href={certificate.pdf}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('Abrir diploma de Coderhouse en PDF', 'Open Coderhouse diploma as PDF')}
    >
      {folder && (
        <>
          <span className="ed-back" />
          <span className="ed-sheet" />
        </>
      )}
      <img
        src={certificate.src}
        width={certificate.width}
        height={certificate.height}
        loading="lazy"
        decoding="async"
        alt=""
      />
      {folder ? (
        <>
          <span className="ed-pocket" aria-hidden="true">
            <svg viewBox="0 0 460 172" preserveAspectRatio="none">
              <path d="M1 20Q1 1 20 1H133Q144 1 152 10L165 24Q173 32 184 32H440Q459 32 459 51V152Q459 171 440 171H20Q1 171 1 152Z" />
            </svg>
            <span>
              <StudyArt index={0} /> Coderhouse
            </span>
          </span>
          <Ribbon />
        </>
      ) : (
        <svg
          className="ed-clip"
          viewBox="0 0 42 90"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="4"
          aria-hidden="true"
        >
          <path d="M38 57V21a17 17 0 0 0-34 0v52a11 11 0 0 0 22 0V25a5 5 0 0 0-10 0v37" />
        </svg>
      )}
    </a>
  );
}

function Archive({ items, certificate, t }: { items: Study[]; certificate: Certificate; t: Translate }) {
  const [opened, setOpened] = useState<number | null>(null);
  return (
    <>
      <div className="ed-feature">
        <Diploma t={t} certificate={certificate} folder />
        <StudyText study={items[0]} t={t} certificate={certificate} />
      </div>
      <div className="ed-summaries">
        {items.slice(1).map((study, i) => (
          <article key={study.organization} data-open={i === opened}>
            <h3>
              <button
                aria-expanded={i === opened}
                aria-controls={'ed-detail-' + i}
                onClick={() => setOpened(i === opened ? null : i)}
              >
                <StudyArt index={i + 1} />
                <span>
                  {study.role}
                  <small>{study.organization}</small>
                </span>
                <span className="o-plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={'ed-detail-' + i} className="ed-fold" inert={i !== opened}>
              <p>
                <strong>{study.date}</strong> · {study.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function EducationSection({
  t,
  children,
  controls,
  layout = 'carpeta',
}: {
  t: Translate;
  children: ReactNode;
  controls?: ReactNode;
  layout?: string;
}) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current!;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add('ed-seen');
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.12 },
    );
    root.querySelectorAll('.ed-feature,.ed-stamps,.ed-entry').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [layout]);
  return (
    <section ref={section} className={'ed ed-' + layout} id="formacion" aria-labelledby="ed-title">
      <div className="ed-header">
        <SectionTitle id="ed-title">{t('Formación', 'Education')}</SectionTitle>
        {controls}
      </div>
      <div key={layout} className="ed-content">
        {children}
      </div>
    </section>
  );
}
export default function Education({
  certificate,
  t,
  controls,
}: {
  certificate: Certificate;
  t: Translate;
  controls?: ReactNode;
}) {
  return (
    <EducationSection t={t} controls={controls}>
      <Archive items={getEducation(t)} certificate={certificate} t={t} />
    </EducationSection>
  );
}
