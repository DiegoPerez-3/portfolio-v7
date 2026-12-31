// The same three line drawings are used as small marks and printed on the stamps.
export function StudyArt({ index }: { index: number }) {
  return (
    <svg
      className="ed-art"
      viewBox="0 0 128 104"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {index === 0 ? (
        <>
          <path d="M10 34 62 12 118 34 64 57Z M31 44v24q33 22 66 0V44" />
          <path d="M63 32 17 51v20m-5 16 5-16 5 16Z" />
          <path d="M40 85q24 12 51 0M55 67l-1 4m10-3v5m10-6 1 4" strokeWidth="3" />
          <path d="m99 12 4-7m4 15 9-5M16 16l7 5" strokeWidth="3.5" />
        </>
      ) : index === 1 ? (
        <>
          <path d="M72 51a24 24 0 0 1 31-32L86 35l13 13 17-17a24 24 0 0 1-32 31L54 92a9 9 0 0 1-13-13Z" />
          <circle cx="48" cy="85" r="2" fill="currentColor" />
          <path d="m58 45-4-1-5 10-9-2-6 10 5 6-6 5-9-7-8 3-6-12 7-5-1-8-9-4 3-12 10 1 6-8-2-9 12-4 6 9 9 2 7-7 9 8-4 8" />
          <path d="M40 46a9 9 0 1 1 3-11" />
          <path d="m90 81 4 10m5-17 9 6" strokeWidth="3.5" />
        </>
      ) : (
        <>
          <path d="m6 81 29-46 12 16 25-38 49 68Z M29 81l18-30M56 38l9 6 9-8 12 8 7-2M22 57l12-3 4 4" />
          <path d="m60 72 11-18m3 16 5-8m4 10 3-4M24 90h42m8 0h19" strokeWidth="3.4" />
          <circle cx="30" cy="17" r="8" />
          <path d="M99 27q0-5 6-5a7 7 0 0 1 13 1q7 0 7 6H99" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

export function Ribbon() {
  return (
    <svg className="ed-ribbon" viewBox="0 0 100 122" aria-hidden="true">
      <path
        d="m22 57 -9 60 18-12 13 13 6-51 10 51 12-14 17 9-14-60Z"
        fill="var(--peach)"
        stroke="var(--ink)"
        strokeWidth="4"
      />
      <path
        d={
          Array.from({ length: 32 }, (_, i) => {
            const r = i % 2 ? 39 : 45,
              angle = (Math.PI * i) / 16;
            return (
              (i ? 'L' : 'M') +
              (50 + r * Math.cos(angle)).toFixed(2) +
              ' ' +
              (47 + r * Math.sin(angle)).toFixed(2)
            );
          }).join('') + 'Z'
        }
        fill="var(--peach)"
        stroke="var(--ink)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="47" r="31" stroke="var(--ink)" strokeWidth="2" fill="none" />
      <path
        d="M34 48l11 10 21-23"
        stroke="var(--ink)"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
