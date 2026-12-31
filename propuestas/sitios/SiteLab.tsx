import { useEffect, useRef, useState } from 'react';
import { getSites, type Translate } from '../../src/data/portfolio';
import { Arrow } from '../../src/components/PortfolioIcons';
import Websites from '../../src/components/Websites';
import Storefront from '../../src/components/Storefront';

export const siteLayouts = ['vidriera', 'persiana', 'paseo'] as const;
export type SiteLayout = (typeof siteLayouts)[number];
type Props = {
  layout: SiteLayout;
  changeLayout: (layout: SiteLayout) => void;
  t: Translate;
  paused: boolean;
};

// Serve previews from Vite's dev root so they stay out of the Pages build.
const shots = import.meta.env.BASE_URL + 'propuestas/sitios/capturas/';
const captures: Record<string, string> = {
  'pittburgers.com': 'pitt',
  'lamuruna.com': 'muruna',
  'perfumeria-mayorista.com': 'perfumeria',
  'estanciabonita.com.ar': 'estancia',
};
const clamp = (x: number, end = 1) => Math.max(0, Math.min(x, end));
const outside = { target: '_blank', rel: 'noopener noreferrer' };
const number = (i: number) => String(i + 1).padStart(2, '0');

function Phone({ src }: { src: string }) {
  return (
    <span className="sl-phone">
      <img src={src} alt="" width="414" height="858" draggable={false} />
    </span>
  );
}

export default function SiteLab({ layout, changeLayout, t, paused }: Props) {
  function choose(next: SiteLayout) {
    if (next === layout) return;
    changeLayout(next);
    history.replaceState(null, '', '../' + next + t('', '-en') + '/#sitios');
    document.getElementById('sitios')?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }

  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.repeat ||
        document.querySelector('dialog[open], :popover-open') ||
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      )
        return;
      const box = document.getElementById('sitios')!.getBoundingClientRect();
      if (box.top > innerHeight / 2 || box.bottom < innerHeight / 2) return;
      const next = siteLayouts[Number(event.key) - 1];
      if (next) choose(next);
    }
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  }, [layout, t]);

  const controls = (
    <div className="sl-switch" role="group" aria-label={t('Comparar propuestas', 'Compare layouts')}>
      {siteLayouts.map((name, i) => (
        <button key={name} aria-pressed={layout === name} onClick={() => choose(name)}>
          <span>{i + 1}</span> {name}
        </button>
      ))}
    </div>
  );
  if (layout === 'persiana') return <Websites t={t}>{controls}</Websites>;
  return <Gallery key={layout} layout={layout} t={t} paused={paused} controls={controls} />;
}

function Gallery({
  layout,
  t,
  paused,
  controls,
}: Omit<Props, 'changeLayout'> & { controls: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [stacked, setStacked] = useState(false);
  const sites = getSites(t).map((site) => {
    const key = captures[new URL(site.url).hostname];
    return { ...site, mobile: shots + key + '-mobile.webp' };
  });
  const end = sites.length - 1;

  useEffect(() => {
    const media = matchMedia('(max-height: 555px), (prefers-reduced-motion: reduce)');
    const update = () => setStacked(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const section = root.current!;
    const stage = section.querySelector<HTMLElement>('.sl-stage')!;
    const items = Array.from(section.querySelectorAll<HTMLElement>('.sl-item'));
    let frame = 0;
    function draw() {
      frame = 0;
      const box = section.getBoundingClientRect();
      if (box.top > innerHeight || box.bottom < 0) return;
      if (layout === 'paseo') {
        if (paused) return;
        for (const item of items) {
          const rect = item.getBoundingClientRect();
          const progress = (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight;
          item.style.setProperty('--drift', String(Math.max(-1, Math.min(1, progress))));
        }
        return;
      }
      const travel = box.height - stage.offsetHeight;
      if (travel < 1) return;
      const progress = clamp((-box.top / travel) * (end + 0.4) - 0.2, end);
      const current = Math.round(progress);
      setActive(current);
      if (layout !== 'vidriera') return;
      const turn = clamp(((progress % 1) - 0.12) / 0.76);
      const center = paused ? current : Math.floor(progress) + turn * turn * (3 - 2 * turn);
      items.forEach((item, i) => {
        // Wrap behind the central phone, with the fourth screen out of view.
        const count = end + 1;
        const delta = i - center - count * Math.round((i - center) / count);
        item.style.pointerEvents = Math.abs(delta) > 1.33 ? 'none' : '';
        item.style.setProperty('--delta', String(delta));
        item.style.setProperty('--depth', String(Math.abs(delta)));
        item.style.zIndex = String(10 - Math.round(Math.abs(delta) * 3));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(section);
    observer.observe(stage);
    window.addEventListener('scroll', schedule, { passive: true });
    draw();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, [layout, paused, end, stacked]);

  function go(index: number) {
    const section = root.current!;
    const stage = section.querySelector<HTMLElement>('.sl-stage')!;
    const travel = section.offsetHeight - stage.offsetHeight;
    const top = window.scrollY + section.getBoundingClientRect().top + (travel * (index + 0.2)) / (end + 0.4);
    window.scrollTo({ top, behavior: paused ? 'instant' : 'smooth' });
  }
  const visit = t('Visitar sitio', 'Visit site');
  const current = sites[active];
  return (
    <section
      id="sitios"
      ref={root}
      className={layout === 'vidriera' ? 'sl sl-sticky sl-vidriera' : 'sl sl-paseo'}
      aria-labelledby="sl-title"
    >
      <div className="sl-stage">
        <div className="sl-head">
          <h2 id="sl-title">
            <Storefront />
            {t('Sitios web', 'Websites')}
          </h2>
          {controls}
        </div>
        {layout === 'vidriera' ? (
          <>
            <div className="sl-wheel">
              {sites.map((site, i) => (
                <div className="sl-item" key={site.url} data-current={i === active}>
                  {stacked || i === active ? (
                    <a href={site.url} {...outside} tabIndex={-1} aria-label={visit + ' · ' + site.title}>
                      <Phone src={site.mobile} />
                    </a>
                  ) : (
                    <button onClick={() => go(i)} tabIndex={-1} aria-label={site.title}>
                      <Phone src={site.mobile} />
                    </button>
                  )}
                  <a className="sl-short" href={site.url} {...outside}>
                    {site.title} <Arrow diagonal />
                  </a>
                </div>
              ))}
            </div>
            <div className="sl-caption">
              <button
                onClick={() => go(active - 1)}
                disabled={!active}
                aria-label={t('Sitio anterior', 'Previous site')}
              >
                <Arrow />
              </button>
              <div aria-live="polite">
                <span>
                  {number(active)} / {number(end)}
                </span>
                <h3>
                  <a href={current.url} {...outside}>
                    {current.title} <Arrow diagonal />
                  </a>
                </h3>
                <p>{current.description}</p>
              </div>
              <button
                onClick={() => go(active + 1)}
                disabled={active === end}
                aria-label={t('Sitio siguiente', 'Next site')}
              >
                <Arrow />
              </button>
            </div>
          </>
        ) : (
          <div className="sl-collection">
            {sites.map((site, i) => (
              <article className="sl-item" key={site.url}>
                <div className="sl-copy">
                  <span className="sl-num">{number(i)}</span>
                  <h3>{site.title}</h3>
                  <div className="sl-detail">
                    <p>{site.description}</p>
                    <a className="o-link" {...outside} href={site.url}>
                      {visit} <Arrow diagonal />
                    </a>
                  </div>
                </div>
                <a
                  href={site.url}
                  {...outside}
                  className="sl-view"
                  aria-label={visit + ' · ' + site.title}
                  tabIndex={-1}
                >
                  <img className="sl-desktop" src={site.desktop} alt="" width="1440" height="900" />
                  <Phone src={site.mobile} />
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
