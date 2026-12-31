import { useEffect } from 'react';
import { links, type Translate } from '../../src/data/portfolio';
import ContactSection, { ContactIntro, Profiles } from '../../src/components/ContactSection';
import { Arrow } from '../../src/components/PortfolioIcons';
import { Hello, Flight } from './ContactArt';

export const contactLayouts = ['saludo', 'avion', 'postal'] as const;
export type ContactLayout = (typeof contactLayouts)[number];
type Props = { t: Translate; layout: ContactLayout; changeLayout: (layout: ContactLayout) => void };

export default function ContactLab({ t, layout, changeLayout }: Props) {
  function choose(next: ContactLayout) {
    if (next === layout) return;
    changeLayout(next);
    history.replaceState(null, '', '../' + next + t('', '-en') + '/#contacto');
  }
  useEffect(() => {
    const root = document.getElementById('contacto')!;
    function keys(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.repeat ||
        document.querySelector('dialog[open],:popover-open') ||
        (event.target instanceof HTMLElement &&
          event.target.closest('input,textarea,select,[contenteditable]'))
      )
        return;
      const r = root.getBoundingClientRect();
      const next = contactLayouts[Number(event.key) - 1];
      if (next && r.top < innerHeight / 2 && r.bottom > innerHeight / 2) choose(next);
    }
    window.addEventListener('keydown', keys);
    return () => {
      window.removeEventListener('keydown', keys);
    };
  }, [layout, t]);

  const heading = (
    <h2 id="contact-title">
      <a
        href={links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Hablemos en LinkedIn', 'Connect on LinkedIn')}
      >
        {t('Hablemos', 'Let’s talk')} <Arrow diagonal />
      </a>
    </h2>
  );

  const controls = (
    <div className="cl-switch" role="group" aria-label={t('Comparar propuestas', 'Compare layouts')}>
      {contactLayouts.map((name, i) => (
        <button key={name} aria-pressed={layout === name} onClick={() => choose(name)}>
          <span>{i + 1}</span> {i === 1 ? 'Avión' : name}
        </button>
      ))}
    </div>
  );
  const intro = <ContactIntro t={t} />;
  return (
    <ContactSection t={t} controls={controls} layout={layout}>
      {layout === 'saludo' ? (
        <>
          <Hello />
          {heading}
          {intro}
          <Profiles />
        </>
      ) : layout === 'avion' ? (
        <>
          <div>
            {heading}
            {intro}
            <Profiles />
          </div>
          <Flight t={t} />
        </>
      ) : null}
    </ContactSection>
  );
}
