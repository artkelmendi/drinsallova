type LogoDProps = {
  className?: string;
  title?: string;
};

/**
 * The "D" mark — drawn as an architectural floor plan.
 * The stem is a solid wall (poché), the bowl is a hatched wall section
 * with a doorway opening and door-swing arc, finished with a dimension line.
 */
export default function LogoD({ className, title = "Drin Sallova — D mark" }: LogoDProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <pattern
          id="d-hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
        </pattern>
        <mask id="d-door-gap" maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="120" height="140" fill="white" />
          {/* doorway opening cut through the bowl wall, lower right */}
          <rect
            x="84"
            y="98"
            width="26"
            height="15"
            fill="black"
            transform="rotate(-46 97 105.5)"
          />
        </mask>
      </defs>

      <g mask="url(#d-door-gap)">
        {/* wall poché between outer + inner bowl edges */}
        <path
          d="M31 16 H58 C94 16 112 38 112 70 C112 102 94 124 58 124 H31 V115 H56 C88 115 103 96 103 70 C103 44 88 25 56 25 H31 Z"
          fill="url(#d-hatch)"
        />
        {/* outer edge */}
        <path
          d="M31 16 H58 C94 16 112 38 112 70 C112 102 94 124 58 124 H31"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        {/* inner edge */}
        <path
          d="M31 25 H56 C88 25 103 44 103 70 C103 96 88 115 56 115 H31"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </g>

      {/* door leaf + swing arc inside the counter */}
      <path d="M88.5 96.5 L74 82" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M74 82 A20.5 20.5 0 0 1 94.5 102.5"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2.5 3"
        opacity="0.8"
      />

      {/* stem — solid wall in plan */}
      <rect x="22" y="16" width="9" height="108" fill="currentColor" />

      {/* dimension line */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.7">
        <line x1="22" y1="134" x2="112" y2="134" />
        <line x1="19" y1="137" x2="25" y2="131" />
        <line x1="109" y1="137" x2="115" y2="131" />
      </g>

      {/* registration cross, top right */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.7">
        <circle cx="112" cy="8" r="4.5" fill="none" />
        <line x1="105" y1="8" x2="119" y2="8" />
        <line x1="112" y1="1" x2="112" y2="15" />
      </g>
    </svg>
  );
}
