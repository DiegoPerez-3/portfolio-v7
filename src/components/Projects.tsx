import SectionTitle from './SectionTitle';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { getProjects, type Screenshots, type Translate } from '../data/portfolio';
import { Arrow } from './PortfolioIcons';
import ProjectStory from './ProjectStory';
import ProjectSymbol from './ProjectSymbol';
import '../styles/projects.css';

type Props = {
  images: Screenshots;
  t: Translate;
  layout?: 'foco' | 'baraja' | 'carril';
  children?: ReactNode;
};

export default function Projects({ layout = 'foco', children, images, t }: Props) {
  const panel = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  const [active, setActive] = useState(0);
  const projects = getProjects(t);
  const count = projects.length;
  const project = projects[selected];
  const end = count - 1;

  useEffect(() => {
    function followLink() {
      const index = getProjects(t).findIndex((item) => item.id === location.hash.slice(1));
      if (index >= 0) setActive(index);
    }
    followLink();
    window.addEventListener('hashchange', followLink);
    return () => window.removeEventListener('hashchange', followLink);
  }, [t]);

  function go(index: number) {
    setActive(index);
    if (projects.some((item) => '#' + item.id === location.hash)) {
      history.replaceState(history.state, '', '#' + projects[index].id);
    }
  }
  function open(index: number) {
    select(index);
    panel.current?.showModal();
    panel.current?.scrollTo(0, 0);
  }
  return (
    <section className={'pl pl-' + layout} id="proyectos" aria-labelledby="pl-title">
      <div aria-hidden="true" className="pl-anchors">
        {projects.map((item) => (
          <span id={item.id} key={item.id} />
        ))}
      </div>
      <div className="pl-stage" style={{ '--progress': (active + 1) / count } as CSSProperties}>
        <div className="pl-head">
          <SectionTitle id="pl-title">{t('Proyectos', 'Projects')}</SectionTitle>
          <div className="pl-counter">
            <span aria-live="polite">
              0{active + 1} <span>/ 0{count}</span>
            </span>
            <button
              disabled={active === 0}
              aria-label={t('Proyecto anterior', 'Previous project')}
              onClick={() => go(active - 1)}
            >
              <Arrow />
            </button>
            <button
              disabled={active === end}
              aria-label={t('Proyecto siguiente', 'Next project')}
              onClick={() => go(active + 1)}
            >
              <Arrow />
            </button>
          </div>
        </div>
        <div className="pl-scene">
          {layout === 'foco' && (
            <div className="pl-index">
              {projects.map((item, i) => (
                <button key={item.id} aria-current={i === active ? 'step' : undefined} onClick={() => go(i)}>
                  <ProjectSymbol id={item.id} />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          )}
          <div className="pl-gallery">
            {projects.map((item, i) => (
              <article
                key={item.id}
                className="pl-slide"
                style={
                  {
                    '--past': Number(i < active),
                    '--next': Number(i > active),
                    '--offset': i - active,
                    '--depth': Number(i !== active),
                  } as CSSProperties
                }
                data-project={item.id}
                data-active={active === i}
                inert={active !== i}
              >
                <button className="pl-open" type="button" onClick={() => open(i)} aria-haspopup="dialog">
                  <span className="pl-shot">
                    <img
                      src={images[item.id].src}
                      width={images[item.id].width}
                      height={images[item.id].height}
                      alt={layout === 'foco' ? item.name : ''}
                      decoding="async"
                    />
                    {layout !== 'foco' && (
                      <span className="pl-sticker">
                        <ProjectSymbol id={item.id} />
                      </span>
                    )}
                  </span>
                  <span className="pl-caption">
                    <span>
                      <strong aria-hidden={layout === 'foco'}>{item.name}</strong>
                      <span>{item.line}</span>
                    </span>
                    <span className="pl-more">
                      {t('Ver proyecto', 'View project')} <Arrow diagonal />
                    </span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
        {children}
      </div>
      <dialog
        ref={panel}
        className="pl-story"
        aria-labelledby="pl-story-name"
        onClick={(e) => {
          if (e.target === e.currentTarget) panel.current?.close();
        }}
      >
        <div className="pl-page">
          <div className="pl-story-head">
            <h3 id="pl-story-name">{project.name}</h3>
            <button
              type="button"
              autoFocus
              className="o-viewer-close"
              aria-label={t('Cerrar proyecto', 'Close project')}
              onClick={() => panel.current?.close()}
            >
              <span className="o-plus" />
            </button>
          </div>
          <p className="pl-meta">
            {project.kind} · {project.status}
          </p>
          <img
            src={images[project.id].src}
            width={images[project.id].width}
            height={images[project.id].height}
            alt={project.alt}
            loading="lazy"
          />
          {project.link && (
            <a className="o-link" href={project.link} target="_blank" rel="noopener noreferrer">
              {t('Ver producto', 'View product')}
              <Arrow diagonal />
            </a>
          )}
          <ProjectStory project={project} t={t} />
        </div>
      </dialog>
    </section>
  );
}
