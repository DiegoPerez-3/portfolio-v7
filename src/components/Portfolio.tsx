import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Character from './Character';
import Monogram from './Monogram';
import HeroOrbitBand from './HeroOrbitBand';
import ContactSection from './ContactSection';
import SplitText from './reactbits/SplitText';
import AnimatedContent from './reactbits/AnimatedContent';
import Magnet from './reactbits/Magnet';
import ScrollReveal from './reactbits/ScrollReveal';
import ScrollVelocity from './reactbits/ScrollVelocity';
import GlareHover from './reactbits/GlareHover';
import TiltedCard from './reactbits/TiltedCard';
import { useMotionPreference } from './reactbits/useMotionPreference';
import {
  getCapabilities,
  getEducation,
  getExperience,
  getProjects,
  getSites,
  links,
  translate,
  type Language,
  type Project,
  type Screenshots,
  type Translate,
} from '../data/portfolio';

type SectionProps = { paused: boolean; t: Translate };
type Certificate = { src: string; pdf: string; width: number; height: number };

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP);

const compactQuery = '(max-width: 760px), (pointer: coarse)';
const subscribeCompact = (notify: () => void) => {
  const media = window.matchMedia(compactQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const compactSnapshot = () => window.matchMedia(compactQuery).matches;
const compactServerSnapshot = () => true;

export function Arrow({ diagonal = false, down = false }: { diagonal?: boolean; down?: boolean }) {
  return (
    <svg className="o-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={down ? 'M12 4v16m-6-6 6 6 6-6' : diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={`o-star ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="m50 0 10 31 25-16-16 25 31 10-31 10 16 25-25-16-10 31-10-31-25 16 16-25L0 50l31-10L15 15l25 16Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AliveText({ text, paused }: { text: string; paused: boolean }) {
  return (
    <SplitText
      text={text}
      tag="span"
      textAlign="left"
      splitType="words"
      effect="wave"
      hoverEffect="wave"
      duration={0.65}
      delay={50}
      threshold={0}
      rootMargin="12px"
      disabled={paused}
    />
  );
}

function Navigation({
  paused,
  setPaused,
  reduced,
  lang,
  t,
}: SectionProps & {
  setPaused: (value: boolean) => void;
  reduced: boolean;
  lang: Language;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  const [anchor, setAnchor] = useState('inicio');
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const items = [
    { id: 'proyectos', label: t('Proyectos', 'Projects') },
    { id: 'sitios', label: t('Sitios web', 'Websites') },
    { id: 'sobre-mi', label: t('Sobre mí', 'About') },
    { id: 'experiencia', label: t('Experiencia', 'Experience') },
    { id: 'contacto', label: t('Contacto', 'Contact') },
  ];
  const motionText = reduced
    ? t('Movimiento reducido', 'Reduced motion')
    : paused
      ? t('Activar animaciones', 'Resume animations')
      : t('Pausar animaciones', 'Pause animations');
  const otherLanguage = lang === 'es' ? 'en' : 'es';

  useEffect(() => {
    // Keep the language switch on the current case or education block within the longer sections.
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section[id], .o-project[id], #experiencia, #formacion'),
    ).reverse();
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const current = sections.find((section) => visible.has(section));
        if (!current) return;
        setAnchor(current.id);
        const parent = current.closest('section')?.id;
        setActive(['experiencia', 'formacion'].includes(current.id) ? 'experiencia' : (parent ?? current.id));
      },
      { rootMargin: '-21% 0px -72% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header ref={nav} className={`o-header ${open ? 'is-open' : ''}`}>
      <a
        href="#inicio"
        className="o-brand"
        onClick={() => setOpen(false)}
        aria-label={t('Diego Pérez, inicio', 'Diego Pérez, home')}
      >
        <Monogram />
      </a>
      <nav
        id="main-navigation"
        className="o-nav"
        aria-label={t('Navegación principal', 'Main navigation')}
        onBlur={(event) => {
          if (open && !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggle.current)
            setOpen(false);
        }}
      >
        {items.map((item) => (
          <a
            href={`#${item.id}`}
            key={item.id}
            aria-current={active === item.id ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
      <div className="o-header-actions">
        <a
          className="o-language"
          href={`${import.meta.env.BASE_URL}${lang === 'es' ? 'en/' : ''}#${anchor}`}
          lang={otherLanguage}
          hrefLang={otherLanguage}
          aria-label={t('English', 'Español')}
        >
          {otherLanguage.toUpperCase()}
        </a>
        <button
          className="o-motion-button"
          disabled={reduced}
          onClick={() => setPaused(!paused)}
          aria-pressed={paused || reduced}
          aria-label={motionText}
          title={motionText}
        >
          {paused || reduced ? (
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m7 4 9 6-9 6Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </button>
        <a className="o-header-contact" href="#contacto" onClick={() => setOpen(false)}>
          {t('Hablemos', 'Let’s talk')}
          <Arrow diagonal />
        </a>
        <button
          ref={toggle}
          className="o-menu-button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

const introSelector = 'dialog.portfolio-intro';
const introOpen = () => document.querySelector<HTMLDialogElement>(introSelector)?.open ?? false;
const introServerSnapshot = () => true;
function subscribeIntro(notify: () => void) {
  const dialog = document.querySelector(introSelector);
  const observer = new MutationObserver(notify);
  if (dialog) observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  return () => observer.disconnect();
}

function Hero({ paused: motionPaused, portrait, t }: SectionProps & { portrait: string }) {
  const presenting = useSyncExternalStore(subscribeIntro, introOpen, introServerSnapshot);
  const paused = motionPaused || presenting;
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (paused || !ref.current) return;
      const media = gsap.matchMedia();
      media.add(
        '(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.to('.o-hero-name', {
            y: 48,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 0.5 },
          });
          gsap.to('.o-planet-ring', {
            rotate: -8,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 0.8 },
          });
        },
      );
      return () => media.revert();
    },
    { scope: ref, dependencies: [paused], revertOnUpdate: true },
  );

  return (
    <section id="inicio" className="o-hero orbit-animated" ref={ref} aria-labelledby="hero-title">
      <div className="o-hero-inner">
        <h1 id="hero-title" className="o-hero-name">
          <SplitText
            text="DIEGO PÉREZ"
            tag="span"
            textAlign="center"
            effect="wave"
            hoverEffect="lift"
            trigger="load"
            duration={0.85}
            delay={30}
            disabled={paused}
          />
        </h1>
        <div className="o-hero-copy">
          <AnimatedContent trigger="mount" disabled={paused} delay={0.2} distance={22}>
            <p className="o-eyebrow">{t('WEB Y ESCRITORIO', 'WEB AND DESKTOP')}</p>
            <h2>
              {t('Desarrollador', 'Full-stack')} <br />
              {t('full stack', 'developer')}
            </h2>
            <p>
              {t(
                'Creo software para comercios con TypeScript, React y Node.js.',
                'I build software for retailers with TypeScript, React and Node.js.',
              )}
            </p>
            <a className="o-link" href="#proyectos">
              {t('Ver proyectos', 'View projects')}
              <Arrow down />
            </a>
          </AnimatedContent>
        </div>
        <div className="o-hero-portrait">
          <div className="o-hero-disc" aria-hidden="true" />
          <div className="o-planet-ring" aria-hidden="true" />
          <AnimatedContent trigger="mount" disabled={paused} duration={1} distance={35} className="o-avatar-entry">
            <Character
              paused={paused}
              src={portrait}
              alt={t('Retrato ilustrado de Diego Pérez', 'Illustrated portrait of Diego Pérez')}
            />
          </AnimatedContent>
          <span className="o-hello-bubble o-float" aria-hidden="true">
            {t('hola, mundo', 'hello, world')} <span>✹</span>
          </span>
          <Star className="o-hero-star o-wobble" />
          <span className="o-orbit-dot" aria-hidden="true" />
          <HeroOrbitBand paused={paused} />
        </div>
        <div className="o-hero-side">
          <AnimatedContent trigger="mount" disabled={paused} delay={0.3} distance={22}>
            <div className="o-ideas-badge" aria-hidden="true">
              <Star />
              <span>
                {t('ESPAÑOL', 'SPANISH')}
                <br />
                {t('INGLÉS FLUIDO', 'FLUENT ENGLISH')}
              </span>
            </div>
            <p>
              {t('Busco equipo en', 'Open to roles in')}
              <br />
              <strong>{t('España o EE. UU.', 'the US or Spain.')}</strong>
            </p>
            <Magnet disabled={paused} padding={26} maxOffset={6} magnetStrength={4} wrapperClassName="o-magnet">
              <a className="o-button" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <Arrow diagonal />
              </a>
            </Magnet>
            <span className="o-available">
              <i />
              {t('Disponible para trabajo remoto', 'Available for remote work')}
            </span>
          </AnimatedContent>
        </div>
      </div>
      <div className="o-hero-bottom">
        <span>
          ARGENTINA <span aria-hidden="true">↗</span> UTC−3
        </span>
        <a href="#sitios" className="o-discover">
          {t('Sitios publicados', 'Live websites')}
          <Arrow down />
        </a>
        <span className="o-gaze-hint">
          ◉ <span>{t('Mové el cursor. Te sigo.', 'Move the cursor. I’ll follow.')}</span>
        </span>
        <span className="o-touch-hint">{t('ESPAÑA Y EE. UU.', 'US AND SPAIN')}</span>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  paused,
  image,
  t,
}: SectionProps & {
  project: Project;
  index: number;
  image: Screenshots[Project['id']];
}) {
  const viewer = useRef<HTMLDialogElement>(null);
  const enlarge = t('Ampliar captura', 'Enlarge screenshot');
  return (
    <article
      className={`o-project o-project-${project.id}`}
      id={project.id}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="o-project-top">
        <AnimatedContent className="o-project-art-entry" disabled={paused} distance={35} duration={0.9}>
          <GlareHover
            className="o-project-art"
            borderRadius="28px"
            disabled={paused}
            glareColor="var(--ivory)"
            glareOpacity={0.22}
            transitionDuration={650}
          >
            <TiltedCard disabled={paused} rotateAmplitude={2} scaleOnHover={1.01}>
              <button
                className="o-project-art-button"
                aria-haspopup="dialog"
                onClick={() => viewer.current?.showModal()}
                aria-label={`${enlarge} · ${project.name} · ${project.caption}`}
              >
                <span className="o-project-art-number">
                  0{index + 1} / {project.caption}
                </span>
                <img
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={project.alt}
                  loading="lazy"
                  decoding="async"
                  className="o-product-image"
                />
                <span className="o-art-caption">
                  {enlarge}
                  <span className="o-art-arrow">
                    <Arrow diagonal />
                  </span>
                </span>
              </button>
            </TiltedCard>
          </GlareHover>
        </AnimatedContent>
        <AnimatedContent className="o-project-copy" threshold={0} disabled={paused} distance={27} delay={0.1}>
          <div className="o-project-meta">
            <span>{project.kind}</span>
            <span className="o-project-status">{project.status}</span>
          </div>
          <h3 id={`${project.id}-title`}>{project.name}</h3>
          <p className="o-project-line">{project.line}</p>
          <p className="o-project-description">{project.summary}</p>
          <ul className="o-tools" aria-label={t('Tecnologías principales', 'Key technologies')}>
            {project.stack.slice(0, 5).map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          {project.link ? (
            <a className="o-link o-project-link" href={project.link} target="_blank" rel="noopener noreferrer">
              {project.id === 'pulso' ? t('Ver en GitHub', 'View on GitHub') : t('Ver producto', 'View product')}
              <Arrow diagonal />
            </a>
          ) : (
            <p className="o-project-plan">
              {t(
                'Planeo publicar Pulso como proyecto de código abierto en GitHub.',
                'I plan to open-source Pulso on GitHub.',
              )}
            </p>
          )}
        </AnimatedContent>
      </div>
      <dialog
        ref={viewer}
        className="o-viewer"
        aria-label={project.name}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        <div className="o-viewer-bar">
          <strong>{project.name}</strong>
          <a href={image.src} target="_blank" rel="noopener noreferrer">
            {t('Tamaño original', 'Full size')} <Arrow diagonal />
          </a>
          <button aria-label={t('Cerrar captura', 'Close screenshot')} onClick={() => viewer.current?.close()}>
            ×
          </button>
        </div>
        <img src={image.src} width={image.width} height={image.height} alt={project.alt} loading="lazy" />
      </dialog>
      <details className="o-case">
        <summary>
          <span>
            {t('Cómo lo desarrollé', 'How I built it')}
            <span className="o-sr-only"> · {project.name}</span>
          </span>
          <span className="o-plus" aria-hidden="true" />
        </summary>
        <div className="o-case-content">
          <div className="o-case-intro">
            <span className="o-eyebrow">{t('EL DESAFÍO', 'THE CHALLENGE')}</span>
            <p className="o-case-state">{project.problem}</p>
          </div>
          <div className="o-case-story">
            <div>
              <h4>{t('Mi trabajo', 'My contribution')}</h4>
              <p>{project.role}</p>
            </div>
            <div>
              <h4>{t('Una decisión técnica', 'An engineering decision')}</h4>
              <p>{project.decision}</p>
            </div>
          </div>
          <div className="o-case-scope">
            <h4>{t('Funciones', 'Features')}</h4>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="o-case-stack">
            <h4>{t('Tecnologías', 'Tech stack')}</h4>
            <ul className="o-tools">
              {project.stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </article>
  );
}

function Work({ paused, images, t }: SectionProps & { images: Screenshots }) {
  return (
    <section id="proyectos" className="o-work o-section" aria-labelledby="work-title">
      <div className="o-container">
        <div className="o-work-heading">
          <div id="work-title">
            <p className="o-eyebrow">
              <span>01</span>
              {t('PROYECTOS', 'PROJECTS')}
            </p>
            <SplitText
              tag="h2"
              text={t('Software en acción.', 'Software in action.')}
              textAlign="left"
              effect="rise"
              splitType="words"
              delay={60}
              duration={0.7}
              disabled={paused}
            />
          </div>
          <p>
            {t(
              'Dos productos que desarrollo en Delta Nube y una herramienta que creé para organizar mi propio trabajo.',
              'Two products I build at Delta Nube and a tool I created to manage my own work.',
            )}
          </p>
        </div>
        <div className="o-projects">
          {getProjects(t).map((project, index) => (
            <ProjectCard
              project={project}
              index={index}
              paused={paused}
              image={images[project.id]}
              key={project.id}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Commercial({ paused, t }: SectionProps) {
  return (
    <section id="sitios" className="o-commercial o-section" aria-labelledby="commercial-title">
      <div className="o-container o-commercial-grid">
        <AnimatedContent disabled={paused} distance={28}>
          <p className="o-eyebrow">DELTA NUBE</p>
          <h2 id="commercial-title">
            <AliveText text={t('Sitios web', 'Live client')} paused={paused} />
            <br />
            <span>
              <AliveText text={t('publicados.', 'websites.')} paused={paused} />
            </span>
          </h2>
          <p>
            {t(
              'Desarrollé estos sitios con Delta Nube para restaurantes, una distribuidora de perfumería y un complejo de cabañas en Mendoza.',
              'At Delta Nube I built these sites for restaurants, a fragrance wholesaler and a cabin rental business in Mendoza, Argentina.',
            )}
          </p>
        </AnimatedContent>
        <div className="o-commercial-list">
          {getSites(t).map((site, i) => (
            <AnimatedContent key={site.url} disabled={paused} distance={22} delay={i * 0.035}>
              <a className="o-commercial-item" href={site.url} target="_blank" rel="noopener noreferrer">
                <span className="o-commercial-number">0{i + 1}</span>
                <div>
                  <h3>{site.title}</h3>
                  <p>{site.description}</p>
                </div>
                <Arrow diagonal />
              </a>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

const capabilitySymbols = ['{ }', '↔', '⌘', '▱', '✓', '↗'];
function Capabilities({ paused, t }: SectionProps) {
  const capabilities = getCapabilities(t);
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = capabilities[active];
  return (
    <section id="herramientas" className="o-capabilities o-section" aria-labelledby="capability-title">
      <div className="o-container">
        <div className="o-capability-heading">
          <div>
            <p className="o-eyebrow">
              <span>02</span>
              {t('TECNOLOGÍAS', 'TECHNOLOGIES')}
            </p>
            <h2 id="capability-title">
              <AliveText text={t('De la interfaz', 'From the UI')} paused={paused} />
              <br />
              <span>
                <AliveText text={t('al despliegue.', 'to deployment.')} paused={paused} />
              </span>
            </h2>
          </div>
          <p>
            {t(
              'Trabajo en el frontend y el backend. También me ocupo de las pruebas y de preparar cada versión para su entrega.',
              'I work across the frontend and backend, write tests and prepare releases.',
            )}
          </p>
        </div>
        <div
          className="o-capability-tabs"
          role="tablist"
          aria-label={t('Áreas de desarrollo', 'Engineering skills')}
        >
          {capabilities.map((item, i) => (
            <button
              key={item.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`cap-tab-${i}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="capability-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => {
                let next = i;
                if (event.key === 'ArrowRight') next = (i + 1) % capabilities.length;
                else if (event.key === 'ArrowLeft') next = (i + capabilities.length - 1) % capabilities.length;
                else if (event.key === 'Home') next = 0;
                else if (event.key === 'End') next = capabilities.length - 1;
                else return;
                event.preventDefault();
                setActive(next);
                refs.current[next]?.focus();
              }}
            >
              <span className="o-capability-tab-number">0{i + 1}</span>
              {item.label}
            </button>
          ))}
        </div>
        <div
          className="o-capability-panel"
          id="capability-panel"
          role="tabpanel"
          aria-labelledby={`cap-tab-${active}`}
          tabIndex={0}
        >
          <div className={`o-capability-orbit o-capability-orbit-${active}`} aria-hidden="true">
            <div className="o-cap-ring o-cap-ring-a" />
            <div className="o-cap-ring o-cap-ring-b" />
            <Magnet disabled={paused} maxOffset={12} magnetStrength={4} padding={55} tilt={4} scale={1.04}>
              <span className="o-cap-symbol" key={active}>
                {capabilitySymbols[active]}
              </span>
            </Magnet>
            <span className="o-cap-dot" />
            <Star />
          </div>
          <AnimatedContent
            key={active}
            trigger="mount"
            disabled={paused}
            distance={12}
            duration={0.25}
            className="o-capability-description"
          >
            <span className="o-eyebrow">
              {selected.label} · 0{active + 1} / 0{capabilities.length}
            </span>
            <h3>{selected.title}</h3>
            <p>{selected.statement}</p>
            <ul className="o-tools">
              {selected.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </AnimatedContent>
        </div>
        <p className="o-capability-foot">
          {t(
            'Uso IA para explorar alternativas y preparar pruebas. Reviso los cambios y compruebo los flujos antes de entregar.',
            'I use AI to explore alternatives and draft tests. I review the changes and verify the workflows before shipping.',
          )}
        </p>
      </div>
    </section>
  );
}

function About({ paused, portrait, certificate, t }: SectionProps & { portrait: string; certificate: Certificate }) {
  return (
    <section id="sobre-mi" className="o-about o-section" aria-labelledby="about-title">
      <div className="o-container">
        <div className="o-about-top">
          <TiltedCard
            className="o-about-art orbit-animated"
            bodyClassName="o-about-art-body"
            aria-hidden="true"
            disabled={paused}
            rotateAmplitude={5}
            scaleOnHover={1.015}
          >
            <span className="o-about-circle" />
            <img src={portrait} width="1122" height="1402" alt="" loading="lazy" decoding="async" />
            <span className="o-about-sticker o-float">
              {t('Siempre', 'Always')}
              <br />
              <strong>{t('curioso.', 'curious.')}</strong>
            </span>
            <Star className="o-about-star o-wobble" />
            <span className="o-about-location">ARGENTINA · UTC−3</span>
          </TiltedCard>
          <div className="o-about-copy">
            <p className="o-eyebrow">
              <span>03</span>
              {t('SOBRE MÍ', 'ABOUT ME')}
            </p>
            <h2 id="about-title">
              <AliveText text={t('De la caja', 'From the register')} paused={paused} />
              <br />
              <AliveText text={t('al código.', 'to the code.')} paused={paused} />
            </h2>
            <ScrollReveal tag="p" className="o-about-lead" baseOpacity={0.7} baseOffset={5} disabled={paused}>
              {t(
                'Durante cuatro años estuve a cargo del día a día de un comercio.',
                'I spent four years running the day-to-day operations of a retail store.',
              )}
            </ScrollReveal>
            <p>
              {t(
                'Atendía a clientes, cerraba la caja y hacía pedidos a proveedores. Al diseñar DeltaNube POS pensé en la persona que tiene una fila delante y necesita cobrar aunque se corte internet.',
                'I served customers, balanced the register and placed orders with suppliers. When I designed DeltaNube POS, I pictured the cashier facing a line of customers just as the internet goes down.',
              )}
            </p>
            <div className="o-about-facts">
              <span>Argentina · UTC−3</span>
              <span>{t('Español', 'Spanish')}</span>
              <span>{t('Inglés fluido', 'Fluent English')}</span>
            </div>
          </div>
        </div>
        <div className="o-journey" id="experiencia">
          <div className="o-journey-label">
            <h3>{t('Experiencia', 'Experience')}</h3>
          </div>
          <div className="o-timeline">
            {getExperience(t).map((item, index) => (
              <AnimatedContent key={item.organization} disabled={paused} distance={24} delay={index * 0.05}>
                <article className="o-timeline-item">
                  <span className="o-timeline-dot" aria-hidden="true" />
                  <p className="o-timeline-date">{item.date}</p>
                  <h4>{item.organization}</h4>
                  <p className="o-timeline-role">{item.role}</p>
                  <p>{item.description}</p>
                  <ul className="o-timeline-points">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              </AnimatedContent>
            ))}
          </div>
        </div>
        <div className="o-education" id="formacion">
          <h3>{t('Formación', 'Education')}</h3>
          <div>
            {getEducation(t).map((item) => item.credential ? (
              <article key={item.organization} className="o-certificate">
                <a href={certificate.pdf} target="_blank" rel="noopener noreferrer" className="o-certificate-preview">
                  <img
                    src={certificate.src}
                    width={certificate.width}
                    height={certificate.height}
                    alt={t('Abrir certificado de Coderhouse en PDF', 'Open Coderhouse certificate as PDF')}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div>
                  <p className="o-certificate-meta">{item.organization} · {item.duration} · {item.date}</p>
                  <h4>{item.role}</h4>
                  <p>{item.description}</p>
                  <div className="o-certificate-links">
                    <a className="o-link" href={item.credential} target="_blank" rel="noopener noreferrer">
                      {t('Ver credencial en POK', 'View credential on POK')} <Arrow diagonal />
                    </a>
                    <a className="o-link" href={certificate.pdf} download="Diego-Perez-Coderhouse.pdf">
                      {t('Descargar PDF', 'Download PDF')} <Arrow down />
                    </a>
                  </div>
                </div>
              </article>
            ) : (
              <details className="o-education-item" key={item.organization}>
                <summary>
                  <span>
                    <strong>{item.role}</strong>
                    <small>
                      {item.organization} · {item.date}
                    </small>
                  </span>
                  <span className="o-plus" aria-hidden="true" />
                </summary>
                <div>
                  <p>{item.description}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio({
  images,
  lang,
}: {
  images: { portrait: string; curious: string; wink: string; projects: Screenshots; certificate: Certificate };
  lang: Language;
}) {
  const t = translate(lang);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = useMotionPreference();
  const compact = useSyncExternalStore(subscribeCompact, compactSnapshot, compactServerSnapshot);
  const root = useRef<HTMLDivElement>(null);
  const still = paused || reduced || hidden;

  useEffect(() => {
    try {
      setPaused(localStorage.getItem('diego-v7-motion') === 'paused');
    } catch {
      /* Storage is optional. */
    }
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    let refreshFrame = 0;
    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    document.addEventListener('toggle', refresh, true);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          (entry.target as HTMLElement).dataset.visible = String(entry.isIntersecting);
        }),
      { rootMargin: '80px' },
    );
    root.current?.querySelectorAll('.orbit-animated').forEach((element) => observer.observe(element));
    return () => {
      cancelAnimationFrame(refreshFrame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('toggle', refresh, true);
    };
  }, []);

  function changePaused(value: boolean) {
    setPaused(value);
    try {
      localStorage.setItem('diego-v7-motion', value ? 'paused' : 'active');
    } catch {
      /* Motion still works without persistence. */
    }
  }

  return (
    <div
      ref={root}
      className={`orbit-portfolio ${still ? 'o-motion-paused' : ''}`}
      data-motion={still ? 'paused' : 'active'}
    >
      <a className="o-skip-link" href="#contenido">
        {t('Saltar al contenido', 'Skip to content')}
      </a>
      <Navigation paused={paused} setPaused={changePaused} reduced={reduced} lang={lang} t={t} />
      <main id="contenido">
        <Hero paused={still} portrait={images.portrait} t={t} />
        <div className={`o-stack-ribbon ${compact ? 'is-static' : ''}`} aria-hidden="true">
          <ScrollVelocity
            texts={['TypeScript · React · Node.js · PostgreSQL']}
            separator="✳"
            velocity={24}
            fontSize="clamp(22px, 3vw, 43px)"
            gap={30}
            pauseOnHover
            disabled={still || compact}
          />
        </div>
        <Work paused={still} images={images.projects} t={t} />
        <Commercial paused={still} t={t} />
        <Capabilities paused={still} t={t} />
        <About paused={still} portrait={images.curious} certificate={images.certificate} t={t} />
        <ContactSection paused={still} portraitSrc={images.portrait} winkSrc={images.wink} t={t} />
      </main>
      <footer className="o-footer">
        <a
          href="#inicio"
          className="o-footer-brand"
          aria-label={t('Diego Pérez, volver al inicio', 'Diego Pérez, back to top')}
        >
          <Monogram />
        </a>
        <p>
          {t('Diseñado y construido por Diego Pérez.', 'Designed and built by Diego Pérez.')}
          <br />
          <span>{t('Hecho con curiosidad, desde Argentina.', 'Made with curiosity in Argentina.')}</span>
        </p>
        <span className="o-footer-year">© {new Date().getFullYear()}</span>
        <a href="#inicio" className="o-back-top">
          {t('Volver arriba', 'Back to top')}
          <Arrow />
        </a>
      </footer>
    </div>
  );
}
