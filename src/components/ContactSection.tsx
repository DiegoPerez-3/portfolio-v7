import SectionTitle from './SectionTitle';
import { useEffect, useRef, type ReactNode } from 'react';
import { links, type Translate } from '../data/portfolio';
import { Arrow } from './PortfolioIcons';
import { StudyArt } from './StudyArt';
import '../styles/contact.css';

export function Profiles() {
  return (
    <div className="cl-links">
      <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn <Arrow diagonal />
      </a>
      <a href={links.github} target="_blank" rel="noopener noreferrer">
        GitHub <Arrow diagonal />
      </a>
    </div>
  );
}

function Postmark() {
  return (
    <div className="cl-postmark" aria-hidden="true">
      <div className="cl-stamp">
        <StudyArt index={2} />
        <span>Mendoza</span>
      </div>
      <svg className="cl-ink" viewBox="0 0 230 114" fill="none" stroke="currentColor" strokeWidth="2">
        {[32, 47, 62, 77].map((y) => (
          <path key={y} d={'M3 ' + y + 'c25-22 45 20 70 0s47 20 66 0'} />
        ))}
        <circle cx="174" cy="56" r="51" />
        <circle cx="174" cy="56" r="45" />
        <path id="cl-round" d="M138 56a36 36 0 1 1 72 0" stroke="none" />
        <text stroke="none" fill="currentColor" fontWeight="700" fontSize="13" letterSpacing="1.5">
          <textPath href="#cl-round" startOffset="50%" textAnchor="middle">
            ARGENTINA
          </textPath>
        </text>
        <path d="M135 44h78M135 68h78" />
        <text
          x="174"
          y="61"
          fontSize="14"
          fontWeight="700"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
        >
          UTC −3
        </text>
        <path d="m174 72 3 6 7 1-5 5 1 6-6-3-6 3 1-6-5-5 7-1Z" stroke="none" fill="currentColor" />
      </svg>
    </div>
  );
}

export function ContactIntro({ t }: { t: Translate }) {
  return (
    <p className="cl-intro">
      {t(
        'Busco trabajo remoto como desarrollador full stack con equipos de España o Estados Unidos. También acepto proyectos freelance.',
        'I’m looking for a remote full-stack role with a team in the US or Spain. I’m also available for freelance projects.',
      )}
    </p>
  );
}
export function Postcard({ t }: { t: Translate }) {
  return (
    <div className="cl-card">
      <div className="cl-letter">
        <SectionTitle id="contact-title">{t('Hablemos', 'Let’s talk')}</SectionTitle>
        <ContactIntro t={t} />
        <svg
          className="cl-signature"
          viewBox="0 0 152 87"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            pathLength="1"
            d="M20 31Q38 19 71 13Q61 64 37 76C14 87-10 52 36 50L95 43M89 24Q71 67 71 81M72 15C165-24 154 43 81 49M42 78Q92 63 143 57"
          />
        </svg>
      </div>
      <div className="cl-address">
        <Postmark />
        <Profiles />
      </div>
    </div>
  );
}

export default function ContactSection({
  t,
  controls,
  layout = 'postal',
  children,
}: {
  t: Translate;
  controls?: ReactNode;
  layout?: string;
  children?: ReactNode;
}) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('cl-ready');
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(scene.current!);
    return () => observer.disconnect();
  }, [layout]);
  return (
    <section id="contacto" className={'cl cl-' + layout} aria-labelledby="contact-title">
      <div className="o-container">
        {controls}
        <div className="cl-scene" key={layout} ref={scene}>
          {children ?? <Postcard t={t} />}
        </div>
      </div>
    </section>
  );
}
