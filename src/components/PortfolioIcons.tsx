type ArrowProps = { diagonal?: boolean; down?: boolean; className?: string };

export function Arrow({ diagonal = false, down = false, className = 'o-arrow' }: ArrowProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={down ? 'M12 4v16m-6-6 6 6 6-6' : diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star({ className = 'o-star' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="m50 0 10 31 25-16-16 25 31 10-31 10 16 25-25-16-10 31-10-31-25 16 16-25L0 50l31-10L15 15l25 16Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MotionIcon({ paused }: { paused: boolean }) {
  return (
    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={paused ? 'm7 4 9 6-9 6Z' : 'M7 4v12M13 4v12'} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function GazeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="3" fill="currentColor" />
    </svg>
  );
}
