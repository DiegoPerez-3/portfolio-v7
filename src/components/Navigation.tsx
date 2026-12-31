import { useEffect, useRef, useState } from 'react';
import { Arrow, MotionIcon } from './PortfolioIcons';
import Monogram from './Monogram';
import type { Translate, Language } from '../data/portfolio';

export default function Navigation({
  paused,
  setPaused,
  reduced,
  lang,
  languagePath,
  t,
}: {
  paused: boolean;
  t: Translate;
  setPaused: (value: boolean) => void;
  reduced: boolean;
  lang: Language;
  languagePath?: string;
}) {
  const [active, setActive] = useState('inicio');
  const [anchor, setAnchor] = useState('inicio');
  const panel = useRef<HTMLElement>(null);
  const items = [
    { id: 'proyectos', label: t('Proyectos', 'Projects') },
    { id: 'sitios', label: t('Sitios web', 'Websites') },
    { id: 'herramientas', label: t('Tecnologías', 'Technologies') },
    { id: 'sobre-mi', label: t('Sobre mí', 'About') },
    { id: 'experiencia', label: t('Experiencia', 'Experience') },
    { id: 'formacion', label: t('Formación', 'Education') },
    { id: 'contacto', label: t('Hablemos', 'Let’s talk') },
  ];
  const motionText = reduced
    ? t('Movimiento reducido', 'Reduced motion')
    : paused
      ? t('Activar animaciones', 'Resume animations')
      : t('Pausar animaciones', 'Pause animations');
  const otherLanguage = lang === 'es' ? 'en' : 'es';

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]')).reverse();
    let frame = 0;
    const sync = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      const current = atEnd
        ? sections[0]
        : sections.find((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.32);
      if (!current) return;
      setActive(current.id);
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, []);

  const close = () => panel.current?.hidePopover();
  return (
    <header className="index-bar" data-home={active === 'inicio'}>
      <a
        className="index-logo"
        href="#inicio"
        onClick={close}
        aria-label={t('JP · Inicio de DiegoJP', 'JP · DiegoJP home')}
      >
        <Monogram />
      </a>
      <button type="button" className="index-toggle" popoverTarget="main-navigation">
        {t('Menú', 'Menu')} <span aria-hidden="true" />
      </button>
      <nav
        id="main-navigation"
        className="index-sheet"
        ref={panel}
        popover="auto"
        aria-label={t('Navegación principal', 'Main navigation')}
        onBlur={(event) => {
          const next = event.relatedTarget;
          if (next && !event.currentTarget.contains(next)) close();
        }}
        onToggle={(event) => {
          if (event.newState === 'open') {
            const current = document.querySelector<HTMLElement>('.pl-slide[data-active="true"]:not([id])');
            setAnchor(active === 'proyectos' ? (current?.dataset.project ?? active) : active);
          }
          if (event.newState === 'open' && document.activeElement?.matches('.index-toggle:focus-visible')) {
            event.currentTarget
              .querySelector<HTMLAnchorElement>('a[href^="#"]')
              ?.focus({ preventScroll: true });
          }
        }}
      >
        <div className="index-controls">
          <a
            className="o-language"
            href={`${languagePath ?? import.meta.env.BASE_URL + (lang === 'es' ? 'en/' : '')}#${anchor}`}
            lang={otherLanguage}
            hrefLang={otherLanguage}
            aria-label={t('English', 'Español')}
          >
            {otherLanguage.toUpperCase()}
          </a>
          <button
            type="button"
            className="o-motion-button"
            disabled={reduced}
            onClick={() => setPaused(!paused)}
            aria-pressed={paused || reduced}
            aria-label={motionText}
            title={motionText}
          >
            <MotionIcon paused={paused || reduced} />
          </button>
          <button
            type="button"
            aria-label={t('Cerrar menú', 'Close menu')}
            className="index-close"
            popoverTarget="main-navigation"
            popoverTargetAction="hide"
          />
        </div>
        {items.map(({ id, label }) => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={close}>
            {label}
            {id === 'contacto' && <Arrow diagonal />}
          </a>
        ))}
      </nav>
    </header>
  );
}
