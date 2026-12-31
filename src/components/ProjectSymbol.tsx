import type { ProjectId } from '../data/portfolio';

export default function ProjectSymbol({ id }: { id: ProjectId }) {
  return (
    <svg
      className="pl-symbol"
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {id === 'delta-pos' ? (
        <>
          <path d="M13 67h74v18H13zM16 67l10-29h48l10 29M33 38V10l8 5 9-5 9 5 8-5v28M42 26h16M45 76h10" />
          <path strokeWidth="5.5" d="M35 48h3m10 0h3m10 0h3M32 57h4m10 0h6m10 0h5" />
          <path d="M19 28l-9-5m15-5-4-9" />
        </>
      ) : id === 'delta-gastronomia' ? (
        <>
          <path d="M13 66a37 37 0 0 1 74 0M6 67h88l-9 12H15zM47 28a6 6 0 1 1 6 0M26 56q3-10 14-14" />
          <path d="M75 23l5-10m3 18 10-4" />
        </>
      ) : (
        <>
          <path d="M9 54h16l11-24 13 48 15-63 10 39h16" />
          <path d="M15 35l-7-6m17-4-3-10m54 56 5 10m4-18 9 5" />
        </>
      )}
    </svg>
  );
}
