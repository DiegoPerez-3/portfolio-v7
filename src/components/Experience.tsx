import SectionTitle from './SectionTitle';
import { getExperience, type Translate } from '../data/portfolio';
import { Arrow } from './PortfolioIcons';
import Trace from './Trace';

function WorkIcon({ organization }: { organization: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {organization === 'Delta Nube' ? (
        <>
          <path pathLength="1" d="M28 75h-3a20 20 0 0 1-1-40 26 26 0 0 1 51 4 18 18 0 0 1 1 36h-4" />
          <path pathLength="1" d="M50 45 32 78h36Z" />
          <path pathLength="1" d="M78 21l5-9m2 17 10-3" stroke="var(--peach)" strokeWidth="4" />
        </>
      ) : (
        <>
          <path pathLength="1" d="M23 14h10v10h10v10h10v10h10v10h10v10H56v9h9v14H51V77h-9V67h-9v10H23Z" />
          <path
            pathLength="1"
            d="M44 14h11M14 35v10M13 14 6 7M23 5V1M12 24H4"
            stroke="var(--peach)"
            strokeWidth="4"
          />
        </>
      )}
    </svg>
  );
}

export default function Experience({ t, paused }: { t: Translate; paused: boolean }) {
  return (
    <section className="o-section o-journey" id="experiencia" aria-labelledby="experience-title">
      <div className="o-container">
        <SectionTitle id="experience-title">{t('Experiencia', 'Experience')}</SectionTitle>
        <Trace
          paused={paused}
          items={getExperience(t).map((item) => ({
            key: item.organization,
            symbol: <WorkIcon organization={item.organization} />,
            content: (
              <>
                <p className="o-timeline-date">{item.date}</p>
                <h3>{item.organization}</h3>
                <p className="o-timeline-role">{item.role}</p>
                <p>{item.description}</p>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>
                      <Arrow />
                      {detail}
                    </li>
                  ))}
                </ul>
              </>
            ),
          }))}
        />
      </div>
    </section>
  );
}
