import { useEffect, useRef, useState } from 'react';
import PlanetHero from '../../src/components/PlanetHero';
import Monogram from '../../src/components/Monogram';
import { Arrow, MotionIcon } from '../../src/components/PortfolioIcons';
import { useMotionPreference } from '../../src/components/reactbits/useMotionPreference';
import { translate, type Language } from '../../src/data/portfolio';

export const variants = ['aire', 'isla', 'indice'] as const;
type Variant = (typeof variants)[number];
const titles = { aire: '01 · Aire', isla: '02 · Isla', indice: '03 · Índice' };

export default function NavbarLab({ initial }: { initial: Variant }) {
  const [variant, setVariant] = useState(initial);
  const [lang, setLang] = useState<Language>('es');
  const [paused, setPaused] = useState(false);
  const reduced = useMotionPreference();
  const still = reduced || paused;
  const panel = useRef<HTMLElement>(null);
  const t = translate(lang);
  const home = import.meta.env.BASE_URL + (lang === 'en' ? 'en/' : '');
  const items = [
    ['proyectos', t('Proyectos', 'Projects')],
    ['sitios', t('Sitios web', 'Websites')],
    ['sobre-mi', t('Sobre mí', 'About')],
    ['experiencia', t('Experiencia', 'Experience')],
  ];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = 'DiegoJP · ' + titles[variant];
  }, [lang, variant]);

  useEffect(() => {
    const close = () => panel.current?.hidePopover();
    const compare = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.repeat) return;
      const choice = variants[Number(event.key) - 1];
      if (!choice) return;
      close();
      setVariant(choice);
      history.replaceState(null, '', '../' + choice + '/');
    };
    const desktop = matchMedia('(min-width: 900px)');
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', compare);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', compare);
    };
  }, []);

  const motionLabel = reduced
    ? t('Movimiento reducido', 'Reduced motion')
    : paused
      ? t('Activar animaciones', 'Resume animations')
      : t('Pausar animaciones', 'Pause animations');
  const settings = (
    <div className="nb-settings">
      <button
        type="button"
        onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
        lang={t('en', 'es')}
        aria-label={t('English', 'Español')}
      >
        {t('EN', 'ES')}
      </button>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        disabled={reduced}
        aria-label={motionLabel}
        title={motionLabel}
        aria-pressed={still}
      >
        <MotionIcon paused={still} />
      </button>
    </div>
  );
  const links = items.map(([id, label]) => (
    <a key={id} href={home + '#' + id}>
      {label}
    </a>
  ));
  const contact = (
    <a className="nb-talk" href={home + '#contacto'}>
      {t('Hablemos', 'Let’s talk')} <Arrow diagonal />
      <svg className="nb-stroke" viewBox="0 0 94 9" aria-hidden="true">
        <path
          d="M2 7 Q38 -1 92 4 Q46 2 15 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </a>
  );
  const navLabel = t('Navegación principal', 'Main navigation');
  return (
    <div className={still ? 'o-motion-paused' : ''} data-motion={still ? 'paused' : 'active'}>
      <header className={'nb nb-' + variant}>
        <a className="nb-logo" href="#inicio" aria-label={t('DiegoJP, inicio', 'DiegoJP, home')}>
          <Monogram />
        </a>
        <nav className="nb-inline" aria-label={navLabel}>
          {links}
        </nav>
        <div className="nb-tools">
          {settings}
          {contact}
        </div>
        <button type="button" className="nb-toggle" popoverTarget="nb-menu">
          {t('Menú', 'Menu')} <span aria-hidden="true" />
        </button>
        <nav
          id="nb-menu"
          ref={panel}
          className="nb-panel"
          popover="auto"
          aria-label={navLabel}
          onToggle={(event) => {
            if (event.newState === 'open' && document.activeElement?.matches('.nb-toggle:focus-visible')) {
              event.currentTarget.querySelector('a')?.focus({ preventScroll: true });
            }
          }}
        >
          <div className="nb-panel-top">
            {settings}
            <button
              type="button"
              className="nb-close"
              popoverTarget="nb-menu"
              popoverTargetAction="hide"
              aria-label={t('Cerrar menú', 'Close menu')}
            />
          </div>
          {links}
          {contact}
        </nav>
      </header>
      <main>
        <PlanetHero t={t} paused={still} />
      </main>
    </div>
  );
}
