import {StudyArt} from '../../src/components/StudyArt';
// Small inward arcs give the four sides of each stamp a perforated edge.
const edge = (x: number, y: number, n: number) =>
  (' a4 4 0 0 0 ' + x + ' ' + y + ' l' + x * 0.5 + ' ' + y * 0.5).repeat(n);
const stamp = 'M6 6' + edge(8, 0, 15) + edge(0, 8, 17) + edge(-8, 0, 15) + edge(0, -8, 17) + 'Z';
export function Stamp({ index, label }: { index: number; label: string }) {
  return (
    <span className="ed-stamp">
      <svg className="ed-paper" viewBox="0 0 192 216" aria-hidden="true">
        <path d={stamp} fill="var(--stock)" />
        <g fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="18" y="18" width="156" height="180" />
          <path d="M18 154h156M30 35h94" />
          <circle cx="153" cy="35" r="11" />
        </g>
        <text x="153" y="39" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">
          0{index + 1}
        </text>
      </svg>
      <StudyArt index={index} />
      <span>{label}</span>
    </span>
  );
}
