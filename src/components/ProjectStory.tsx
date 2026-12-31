import type { Project, Translate } from '../data/portfolio';
import { Arrow } from './PortfolioIcons';
export default function ProjectStory({ project, t }: { project: Project; t: Translate }) {
  return (
    <div className="o-case-content">
      <div className="o-case-intro">
        <h4>{t('El desafío', 'The challenge')}</h4>
        <p className="o-case-state">{project.problem}</p>
      </div>
      <div className="o-case-story">
        <div>
          <h4>{t('El resultado', 'The result')}</h4>
          <p>{project.summary}</p>
        </div>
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
            <li key={feature}>
              <Arrow diagonal />
              {feature}
            </li>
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
        {!project.link && (
          <p>
            {t(
              'Planeo publicar Pulso como proyecto de código abierto en GitHub.',
              'I plan to open-source Pulso on GitHub.',
            )}
          </p>
        )}
      </div>
    </div>
  );
}
