"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

type FloorPlanProps = {
  /** 0 → 1 drawing progress */
  progress: MotionValue<number>;
  className?: string;
};

/**
 * Apartment floor plan that draws itself as the user scrolls.
 * Walls ink themselves first, then partitions, door swings,
 * furniture and finally room labels + dimensions.
 */
export default function FloorPlan({ progress, className }: FloorPlanProps) {
  const walls = useTransform(progress, [0.0, 0.3, 1], [0, 1, 1]);
  const partitions = useTransform(progress, [0.22, 0.5, 1], [0, 1, 1]);
  const doors = useTransform(progress, [0.45, 0.65, 1], [0, 1, 1]);
  const furnitureOpacity = useTransform(progress, [0.58, 0.8, 1], [0, 1, 1]);
  const labelsOpacity = useTransform(progress, [0.78, 0.95, 1], [0, 1, 1]);

  const wallStyle = { pathLength: walls };
  const partStyle = { pathLength: partitions };
  const doorStyle = { pathLength: doors };

  return (
    <svg
      viewBox="0 0 940 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Apartment floor plan drawing itself"
    >
      {/* ---------- outer walls (double line) ---------- */}
      <g stroke="currentColor" strokeWidth="2.5">
        <motion.path style={wallStyle} d="M60 60 H880 V620 H60 Z" />
      </g>
      <g stroke="currentColor" strokeWidth="1.2" opacity="0.9">
        <motion.path style={wallStyle} d="M74 74 H866 V606 H74 Z" />
      </g>

      {/* ---------- partitions ---------- */}
      <g stroke="currentColor" strokeWidth="1.6">
        {/* right zone divider (gap for bedroom door y 150-196) */}
        <motion.path style={partStyle} d="M590 74 V150 M590 196 V606" />
        {/* bedroom / bath divider (gap for bath door x 700-746) */}
        <motion.path style={partStyle} d="M590 380 H700 M746 380 H866" />
        {/* entry vestibule wall (gap = entrance door x 300-352) */}
        <motion.path style={partStyle} d="M74 470 H150 M150 470 V606" />
      </g>

      {/* ---------- door leaves + swings ---------- */}
      <g stroke="currentColor" strokeWidth="1.3">
        {/* entrance in bottom wall */}
        <motion.path style={doorStyle} d="M300 606 L300 554" />
        <motion.path style={doorStyle} d="M300 554 A52 52 0 0 1 352 606" strokeDasharray="3 4" opacity="0.7" />
        {/* bedroom door */}
        <motion.path style={doorStyle} d="M590 150 L636 150" />
        <motion.path style={doorStyle} d="M636 150 A46 46 0 0 1 590 196" strokeDasharray="3 4" opacity="0.7" />
        {/* bath door */}
        <motion.path style={doorStyle} d="M700 380 L700 334" />
        <motion.path style={doorStyle} d="M700 334 A46 46 0 0 1 746 380" strokeDasharray="3 4" opacity="0.7" />
      </g>

      {/* ---------- furniture ---------- */}
      <motion.g
        style={{ opacity: furnitureOpacity }}
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.85"
      >
        {/* sofa L */}
        <rect x="120" y="130" width="200" height="58" rx="6" />
        <rect x="120" y="188" width="58" height="120" rx="6" />
        <line x1="178" y1="145" x2="178" y2="173" />
        <line x1="236" y1="145" x2="236" y2="173" />
        {/* coffee table */}
        <circle cx="268" cy="250" r="34" />
        {/* rug */}
        <rect x="110" y="115" width="300" height="230" strokeDasharray="5 6" opacity="0.5" />
        {/* dining table + chairs */}
        <rect x="400" y="440" width="130" height="66" rx="4" />
        <circle cx="420" cy="425" r="11" />
        <circle cx="465" cy="425" r="11" />
        <circle cx="510" cy="425" r="11" />
        <circle cx="420" cy="522" r="11" />
        <circle cx="465" cy="522" r="11" />
        <circle cx="510" cy="522" r="11" />
        {/* kitchen counter along top */}
        <rect x="400" y="74" width="190" height="52" />
        <circle cx="440" cy="100" r="14" />
        <rect x="490" y="86" width="56" height="28" rx="3" />
        {/* bed */}
        <rect x="660" y="120" width="150" height="200" rx="4" />
        <rect x="660" y="120" width="150" height="46" rx="4" />
        <rect x="636" y="128" width="18" height="38" rx="3" />
        <rect x="816" y="128" width="18" height="38" rx="3" />
        {/* wardrobe */}
        <rect x="620" y="240" width="30" height="130" />
        <line x1="620" y1="305" x2="650" y2="305" />
        {/* bath: tub + basin + wc */}
        <rect x="760" y="420" width="90" height="170" rx="18" />
        <rect x="775" y="440" width="60" height="130" rx="14" opacity="0.6" />
        <circle cx="650" cy="440" r="22" />
        <rect x="625" y="540" width="50" height="40" rx="12" />
      </motion.g>

      {/* ---------- labels + dimensions ---------- */}
      <motion.g style={{ opacity: labelsOpacity }} fill="currentColor" stroke="none">
        <text x="245" y="390" textAnchor="middle" fontSize="17" letterSpacing="4" opacity="0.9">LIVING</text>
        <text x="245" y="412" textAnchor="middle" fontSize="11" letterSpacing="2" opacity="0.5">32.4 M²</text>
        <text x="495" y="180" textAnchor="middle" fontSize="17" letterSpacing="4" opacity="0.9">KITCHEN</text>
        <text x="495" y="202" textAnchor="middle" fontSize="11" letterSpacing="2" opacity="0.5">11.8 M²</text>
        <text x="735" y="230" textAnchor="middle" fontSize="17" letterSpacing="4" opacity="0.9">SLEEP</text>
        <text x="735" y="252" textAnchor="middle" fontSize="11" letterSpacing="2" opacity="0.5">16.2 M²</text>
        <text x="728" y="500" textAnchor="middle" fontSize="17" letterSpacing="4" opacity="0.9">BATH</text>
        <text x="728" y="522" textAnchor="middle" fontSize="11" letterSpacing="2" opacity="0.5">7.6 M²</text>
        <text x="112" y="545" textAnchor="middle" fontSize="12" letterSpacing="3" opacity="0.7">ENTRY</text>
      </motion.g>

      <motion.g style={{ opacity: labelsOpacity }} stroke="currentColor" strokeWidth="1" opacity="0.55">
        {/* top dimension */}
        <line x1="60" y1="34" x2="880" y2="34" />
        <line x1="57" y1="37" x2="63" y2="31" />
        <line x1="877" y1="37" x2="883" y2="31" />
        <line x1="60" y1="26" x2="60" y2="42" strokeWidth="0.6" />
        <line x1="880" y1="26" x2="880" y2="42" strokeWidth="0.6" />
        {/* left dimension */}
        <line x1="30" y1="60" x2="30" y2="620" />
        <line x1="27" y1="63" x2="33" y2="57" />
        <line x1="27" y1="623" x2="33" y2="617" />
      </motion.g>
      <motion.g style={{ opacity: labelsOpacity }} fill="currentColor" stroke="none">
        <text x="470" y="22" textAnchor="middle" fontSize="12" letterSpacing="3" opacity="0.7">12.40 M</text>
        <text x="16" y="340" textAnchor="middle" fontSize="12" letterSpacing="3" opacity="0.7" transform="rotate(-90 16 340)">
          8.60 M
        </text>
        <text x="880" y="660" textAnchor="end" fontSize="11" letterSpacing="3" opacity="0.5">
          RESIDENCE 04 — LEVEL 03 — SCALE 1:50
        </text>
      </motion.g>
    </svg>
  );
}
