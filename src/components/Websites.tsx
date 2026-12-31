import SectionTitle from './SectionTitle';
import { useState, type ReactNode } from 'react';
import { getSites, type Translate } from '../data/portfolio';
import { Arrow } from './PortfolioIcons';
import '../styles/websites.css';

export default function Websites({ t, children }: { t: Translate; children?: ReactNode }) {
  const [selected, select] = useState(0);
  const sites = getSites(t);
  const visit = t('Visitar sitio', 'Visit site');

  return (
    <section id="sitios" className="sl sl-persiana" aria-labelledby="sl-title">
      <div className="sl-stage">
        <div className="sl-head">
          <SectionTitle id="sl-title">{t('Sitios web', 'Websites')}</SectionTitle>
          {children}
        </div>
        <div className="sl-collection">
          {sites.map((site, i) => {
            const open = selected === i;
            const label = visit + ' · ' + site.title;
            return (
              <article
                className="sl-item"
                key={site.url}
                data-open={open}
                onPointerMove={(event) => {
                  if (open || event.pointerType !== 'mouse' || !(event.movementX || event.movementY)) return;
                  select(i);
                }}
              >
                <div className="sl-copy">
                  <span className="sl-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>
                    <button
                      onClick={() => select(i)}
                      aria-expanded={open}
                      aria-disabled={open}
                      aria-controls={'sl-detail-' + i}
                    >
                      {site.title}
                      <span aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={'sl-detail-' + i} className="sl-detail" inert={!open}>
                    <p>{site.description}</p>
                    <a
                      className="o-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={site.url}
                      aria-label={label}
                    >
                      {visit} <Arrow diagonal />
                    </a>
                  </div>
                </div>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sl-view"
                  aria-label={label}
                  tabIndex={-1}
                  inert={!open}
                >
                  <img
                    className="sl-desktop"
                    src={site.desktop}
                    alt=""
                    width="1440"
                    height="900"
                    loading="lazy"
                  />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
