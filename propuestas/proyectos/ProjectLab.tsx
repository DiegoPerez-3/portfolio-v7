import { useEffect } from 'react';
import type { Screenshots, Translate } from '../../src/data/portfolio';
import Projects from '../../src/components/Projects';

export const layouts = ['foco', 'baraja', 'carril'] as const;
export type Layout = (typeof layouts)[number];
type Props = {
  layout: Layout;
  changeLayout: (value: Layout) => void;
  images: Screenshots;
  t: Translate;
};
export default function ProjectLab({ layout, changeLayout, images, t }: Props) {
  function choose(next: Layout) {
    if (next === layout) return;
    changeLayout(next);
    history.replaceState(null, '', '../' + next + t('', '-en') + '/#proyectos');
  }

  useEffect(() => {
    const section = document.getElementById('proyectos')!;
    function keys(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.repeat ||
        document.querySelector('dialog[open]') ||
        document.querySelector(':popover-open')
      )
        return;
      const rect = section.getBoundingClientRect();
      if (rect.top > innerHeight / 2 || rect.bottom < innerHeight / 2) return;
      const choice = layouts[Number(event.key) - 1];
      if (choice) choose(choice);
    }
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  }, [layout, t]);
  return (
    <Projects layout={layout} images={images} t={t}>
      <div className="pl-switch" role="group" aria-label={t('Comparar propuestas', 'Compare layouts')}>
        {layouts.map((name, i) => (
          <button key={name} aria-pressed={layout === name} onClick={() => choose(name)}>
            <span>{i + 1}</span> {name}
          </button>
        ))}
      </div>
    </Projects>
  );
}
