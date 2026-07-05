const WORDS = ["Architecture", "Interiors", "Masterplanning", "Visualisation", "Detail"];

export default function Marquee() {
  const row = (
    <>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-8 font-display text-4xl font-light italic text-paper/80 md:px-14 md:text-6xl">
            {w}
          </span>
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-bronze" fill="currentColor" aria-hidden>
            <path d="M12 2l2.4 7.6H22l-6.2 4.5 2.4 7.4-6.2-4.6-6.2 4.6 2.4-7.4L2 9.6h7.6z" />
          </svg>
        </span>
      ))}
    </>
  );

  return (
    <div className="overflow-hidden border-y border-line py-8 md:py-12" aria-hidden>
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
