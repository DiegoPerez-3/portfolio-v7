import Storefront from './Storefront';
import '../styles/section-title.css';

const paper = 'currentColor';
const surface = 'var(--surface)';
const peach = 'var(--peach)';

function ProjectsIcon() {
  return (
    <g transform="rotate(-7 75 50)">
      <rect x="22" y="21" width="96" height="66" rx="7" fill={paper} />
      <rect x="18" y="17" width="96" height="66" rx="7" fill={surface} />
      <path d="M18 31h96M27 24h1m6 0h1m6 0h1M59 24h45" />
      <path d="m47 46-10 10 10 10m25-20 10 10-10 10m-8-25-9 30" strokeWidth="3.8" />
      <g className="title-flight">
        <circle cx="110" cy="64" r="23" fill={peach} stroke={surface} strokeWidth="4" />
        <path d="M100 74l20-20m-20 0h20v20" stroke={surface} strokeWidth="4.5" />
      </g>
      <path d="m123 32 10-8m-13 0 5-12m4 27 11-1" />
    </g>
  );
}

function TechIcon() {
  return (
    <g transform="rotate(-8 75 50)">
      <path d="M43 36H25L14 25m29 25H18m25 14H26L16 74m91-38h18l11-11m-29 25h25m-25 14h17l10 10" />
      <path d="M58 8v12m17-12v12M92 8v12M58 80v12m17-12v12m17-12v12" strokeWidth="5" />
      <rect x="46" y="21" width="64" height="64" rx="9" fill={paper} />
      <rect x="42" y="17" width="64" height="64" rx="9" fill={surface} />
      <g className="title-gear" stroke={surface} fill={peach}>
        {Array.from({ length: 8 }, (_, i) => (
          <rect
            key={i}
            x="69"
            y="24"
            width="10"
            height="16"
            rx="2"
            transform={'rotate(' + i * 45 + ' 74 49)'}
            stroke="none"
          />
        ))}
        <circle cx="74" cy="49" r="19" stroke="none" />
        <circle cx="74" cy="49" r="8" fill={surface} />
      </g>
      {[14, 136].map((x) => (
        <circle key={x} cx={x} cy="25" r="4.5" fill={peach} stroke="none" />
      ))}
    </g>
  );
}

function AboutIcon() {
  return (
    <g transform="rotate(-6 75 50)">
      <rect x="22" y="24" width="104" height="64" rx="8" fill={paper} />
      <rect x="18" y="20" width="104" height="64" rx="8" fill={surface} />
      <rect x="59" y="8" width="23" height="20" rx="4" fill={surface} />
      <path d="M66 15h9m-1 30h31M74 57h23M74 69h15" />
      <circle cx="46" cy="46" r="10" fill={paper} />
      <path d="M29 72c2-20 32-20 34 0Z" fill={paper} />
      <path
        className="title-heart"
        d="M117 80 99 63c-12-13 5-27 18-13 13-14 30 0 18 13Z"
        fill={peach}
        stroke={surface}
        strokeWidth="4"
      />
    </g>
  );
}

function ExperienceIcon() {
  return (
    <g transform="rotate(-7 75 50)">
      <path d="M53 29V17q0-7 7-7h22q7 0 7 7v12h-8V18H61v11Z" fill={paper} />
      <rect x="23" y="30" width="103" height="58" rx="7" fill={paper} />
      <rect x="19" y="26" width="103" height="58" rx="7" fill={surface} />
      <path d="M19 37q1 21 51 21t52-21M30 70h17m-17 6h9" />
      <rect x="63" y="50" width="15" height="16" rx="3" fill={paper} />
      <g className="title-clock">
        <circle cx="111" cy="70" r="23" fill={peach} stroke={surface} strokeWidth="4" />
        <path d="M111 70V57" stroke={surface} strokeWidth="4" />
        <path className="title-hand" d="M111 70l10 4" stroke={surface} strokeWidth="4" />
      </g>
      <path d="M11 24 4 18m14 0-3-10" />
    </g>
  );
}

function EducationIcon() {
  return (
    <g transform="rotate(-6 75 50)">
      <path d="M36 39v30q36 27 72 0V39" fill={paper} />
      <path d="M35 38v26q36 26 72 0V38" fill={surface} />
      <path d="m7 36 64-24 65 24v5L71 66 7 41Z" fill={paper} />
      <path d="m7 36 64-24 65 24-65 24Z" fill={surface} />
      <path d="m24 36 39-15" strokeWidth="2" />
      <path d="m71 36 49 10" stroke={peach} strokeWidth="4" />
      <circle cx="71" cy="36" r="5" stroke="none" fill={peach} />
      <g className="title-tassel" stroke={peach} fill={peach}>
        <path d="M120 46v20" strokeWidth="4" />
        <circle cx="120" cy="67" r="4" />
        <path d="m120 71-6 14h12Z" />
      </g>
      <path d="M19 55 9 58m14 4-7 9" />
    </g>
  );
}

function EnvelopeIcon() {
  return (
    <g transform="rotate(-7 75 50)">
      <path d="M25 42 77 9l52 33v44H25Z" fill={paper} />
      <path d="M21 38 73 5l52 33v44H21Z" fill={peach} />
      <g className="title-letter">
        <rect x="36" y="20" width="74" height="51" rx="4" fill="var(--card-paper)" />
        <path d="M51 32h43M51 42h29" />
      </g>
      <path d="M21 38 73 69l52-31v44H21Z" fill={peach} />
      <path d="M21 82 73 54l52 28Z" fill={peach} />
      <path d="m131 23 9-8m-5 16 11-2" />
    </g>
  );
}

const illustrations = {
  'pl-title': ProjectsIcon,
  'sl-title': Storefront,
  'tl-title': TechIcon,
  'about-title': AboutIcon,
  'experience-title': ExperienceIcon,
  'ed-title': EducationIcon,
  'contact-title': EnvelopeIcon,
};

export default function SectionTitle({ id, children }: { id: keyof typeof illustrations; children: string }) {
  const Icon = illustrations[id];
  return (
    <h2 id={id} className="section-title">
      {Icon === Storefront ? (
        <Icon />
      ) : (
        <svg
          className="title-illustration"
          viewBox="0 0 150 100"
          aria-hidden="true"
          fill="none"
          stroke={paper}
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <Icon />
        </svg>
      )}
      {children}
    </h2>
  );
}
