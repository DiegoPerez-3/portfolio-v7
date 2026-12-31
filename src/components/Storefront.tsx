/** A storefront inside a browser, drawn in the same striped palette as the portrait. */
export default function Storefront() {
  return (
    <svg
      className="shop"
      viewBox="0 0 358 234"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g transform="rotate(-6 163 120)">
        <rect x="57" y="39" width="222" height="152" rx="13" fill="currentColor" />
        <rect x="50" y="32" width="222" height="152" rx="13" fill="var(--surface)" />
        <path d="M50 60h222M163 46h92" />
        {[67, 80, 93].map((x) => (
          <circle key={x} cx={x} cy="46" r="3.3" stroke="none" fill="currentColor" />
        ))}
        <path d="M79 181v-59h48v59M115 154v5M147 125h94v37h-94z" />
        <path d="M172 148l11-11m-1 15 14-14" strokeWidth="3" />
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={`M${50 + i * 31.7} 61h31.7L${35 + (i + 1) * 36} 94a18 18 0 0 1-36 0Z`}
            fill={i % 2 ? 'var(--surface)' : 'currentColor'}
          />
        ))}
      </g>
      <path d="M27 76 12 65m24-2L28 44m24 9-1-12" strokeWidth="5" />
      <g className="shop-pointer">
        <path
          d="m238 133 74 32-29 9 18 32-18 10-17-33-20 22Z"
          fill="var(--peach)"
          stroke="var(--ink)"
          strokeWidth="8"
        />
        <path
          d="m238 133 74 32-29 9 18 32-18 10-17-33-20 22Z"
          fill="var(--peach)"
          stroke="var(--peach)"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
