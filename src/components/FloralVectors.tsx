import React from 'react';
import { BrandColors } from '../types';

interface VectorProps extends React.SVGProps<SVGSVGElement> {
  colors: BrandColors;
  scale?: number;
  text?: string;
}

// 1. Eucalyptus branch
export const EucalyptusBranch: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${18 * scale}cqw`, height: `${27 * scale}cqw`, ...style }}
      {...props}
    >
      {/* Stem */}
      <path
        d="M60 170 C62 130, 58 70, 45 15"
        stroke={colors.cocoa}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Leaf 1 */}
      <path
        d="M45 15 C35 12, 25 15, 22 25 C19 35, 28 42, 38 45 C48 48, 52 35, 45 15 Z"
        fill={colors.sage}
        fillOpacity="0.85"
        stroke={colors.cocoa}
        strokeWidth="1"
      />
      <path d="M45 15 Q36 29 38 45" stroke={colors.cocoa} strokeWidth="0.5" strokeOpacity="0.5" />

      {/* Leaf 2 */}
      <path
        d="M45 15 C55 10, 65 12, 70 20 C75 28, 70 38, 60 42 C50 46, 45 35, 45 15 Z"
        fill={colors.seafoam}
        fillOpacity="0.85"
        stroke={colors.cocoa}
        strokeWidth="1"
      />
      <path d="M45 15 Q58 26 60 42" stroke={colors.cocoa} strokeWidth="0.5" strokeOpacity="0.5" />

      {/* Leaf 3 */}
      <path
        d="M52 55 C38 48, 22 50, 18 62 C14 74, 25 85, 38 88 C51 91, 55 78, 52 55 Z"
        fill={colors.sage}
        fillOpacity="0.9"
        stroke={colors.cocoa}
        strokeWidth="1"
      />
      {/* Leaf 4 */}
      <path
        d="M52 55 C65 48, 80 50, 85 60 C90 70, 80 82, 68 85 C56 88, 52 75, 52 55 Z"
        fill={colors.mint}
        fillOpacity="0.8"
        stroke={colors.cocoa}
        strokeWidth="1"
      />

      {/* Leaf 5 */}
      <path
        d="M57 105 C42 100, 28 102, 24 115 C20 128, 32 138, 45 140 C58 142, 62 128, 57 105 Z"
        fill={colors.seafoam}
        fillOpacity="0.95"
        stroke={colors.cocoa}
        strokeWidth="1"
      />
      {/* Leaf 6 */}
      <path
        d="M57 105 C72 100, 85 102, 90 112 C95 122, 85 134, 72 137 C59 140, 57 125, 57 105 Z"
        fill={colors.sage}
        fillOpacity="0.85"
        stroke={colors.cocoa}
        strokeWidth="1"
      />
    </svg>
  );
};

// 2. Premium Layered Rose
export const ElegantRose: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${15 * scale}cqw`, height: `${15 * scale}cqw`, ...style }}
      {...props}
    >
      <g>
        {/* Outer petals */}
        <path
          d="M50 10 C25 10, 10 25, 10 50 C10 75, 25 90, 50 90 C75 90, 90 75, 90 50 C90 25, 75 10, 50 10 Z"
          fill={colors.watercolor}
          fillOpacity="0.9"
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Layer 2 petals */}
        <path
          d="M50 20 C32 20, 20 32, 20 50 C20 68, 32 80, 50 80 C68 80, 80 68, 80 50 C80 32, 68 20, 50 20 Z"
          fill={colors.blush}
          stroke={colors.cocoa}
          strokeWidth="1"
        />
        {/* Layer 3 petals (irregular romantic shapes) */}
        <path
          d="M50 28 C37 28, 28 37, 28 50 C28 62, 35 72, 50 72 C65 72, 72 60, 72 50 C72 38, 62 28, 50 28 Z"
          fill={colors.rose}
          stroke={colors.cocoa}
          strokeWidth="1"
        />
        {/* Center spiral folds */}
        <path
          d="M50 38 C42 38, 38 42, 38 50 C38 58, 44 62, 50 62 C56 62, 62 56, 62 50 C62 44, 55 38, 50 38 Z"
          fill={colors.candy}
          stroke={colors.cocoa}
          strokeWidth="1"
        />
        <path
          d="M50 44 C46 44, 44 46, 44 50 C44 54, 48 56, 50 56 C52 56, 56 53, 56 50"
          stroke={colors.cocoa}
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Detailed petal lines for that "hand-illustrated" feel */}
        <path d="M18 42 C24 45, 28 38, 32 40" stroke={colors.cocoa} strokeWidth="0.8" strokeLinecap="round" />
        <path d="M82 58 C76 54, 70 60, 66 56" stroke={colors.cocoa} strokeWidth="0.8" strokeLinecap="round" />
        <path d="M42 16 C45 22, 38 28, 40 32" stroke={colors.cocoa} strokeWidth="0.8" strokeLinecap="round" />
        <path d="M58 84 C54 78, 60 72, 56 68" stroke={colors.cocoa} strokeWidth="0.8" strokeLinecap="round" />
      </g>
    </svg>
  );
};

// 3. Delicate Peony
export const ElegantPeony: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${16.5 * scale}cqw`, height: `${16.5 * scale}cqw`, ...style }}
      {...props}
    >
      <g transform="translate(5, 5)">
        {/* Outer wavy ruffled petals */}
        <path
          d="M50 0 C25 -5, 5 15, 0 45 C-5 75, 20 95, 50 100 C80 95, 105 75, 100 45 C95 15, 75 -5, 50 0 Z"
          fill={colors.candy}
          fillOpacity="0.85"
          stroke={colors.cocoa}
          strokeWidth="1"
        />
        {/* Many overlapping wavy strokes simulating peony's lush depth */}
        <path
          d="M50 15 C30 10, 15 25, 15 50 C15 75, 30 85, 50 85 C70 85, 85 75, 85 50 C85 25, 70 10, 50 15 Z"
          fill={colors.blush}
          stroke={colors.cocoa}
          strokeWidth="1"
        />
        {/* Inner layers */}
        <path
          d="M50 25 C38 22, 25 32, 25 50 C25 68, 38 75, 50 75 C62 75, 75 68, 75 50 C75 32, 62 22, 50 25 Z"
          fill={colors.rose}
          stroke={colors.cocoa}
          strokeWidth="1"
        />
        {/* Ruffled center segments */}
        <path d="M40 45 C45 42, 55 42, 60 45" stroke={colors.cocoa} strokeWidth="1" strokeLinecap="round" />
        <path d="M35 52 C42 48, 58 48, 65 52" stroke={colors.cocoa} strokeWidth="1" strokeLinecap="round" />
        <path d="M42 60 C46 58, 54 58, 58 60" stroke={colors.cocoa} strokeWidth="1" strokeLinecap="round" />
        {/* Highlights */}
        <circle cx="50" cy="48" r="3" fill={colors.butter} />
        <circle cx="45" cy="51" r="2" fill={colors.butter} />
        <circle cx="55" cy="50" r="2" fill={colors.butter} />
      </g>
    </svg>
  );
};

// 4. Anemone with DARK Center (Explicit Brief Item!)
export const ElegantAnemone: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${18 * scale}cqw`, height: `${18 * scale}cqw`, ...style }}
      {...props}
    >
      {/* Delicate wide paper-thin petals */}
      <g>
        {/* Petal 1 */}
        <path
          d="M50 50 C50 30, 20 10, 25 35 C30 60, 50 50, 50 50 Z"
          fill={colors.offwhite}
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Petal 2 */}
        <path
          d="M50 50 C30 50, 10 20, 35 25 C60 30, 50 50, 50 50 Z"
          fill={colors.watercolor}
          fillOpacity="0.7"
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Petal 3 */}
        <path
          d="M50 50 C30 50, 10 80, 35 75 C60 70, 50 50, 50 50 Z"
          fill={colors.offwhite}
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Petal 4 */}
        <path
          d="M50 50 C50 70, 20 90, 25 65 C30 40, 50 50, 50 50 Z"
          fill={colors.watercolor}
          fillOpacity="0.7"
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Petal 5 */}
        <path
          d="M50 50 C50 70, 80 90, 75 65 C70 40, 50 50, 50 50 Z"
          fill={colors.offwhite}
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Petal 6 */}
        <path
          d="M50 50 C70 50, 90 80, 65 75 C40 70, 50 50, 50 50 Z"
          fill={colors.watercolor}
          fillOpacity="0.7"
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Petal 7 */}
        <path
          d="M50 50 C70 50, 90 20, 65 25 C40 30, 50 50, 50 50 Z"
          fill={colors.offwhite}
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />
        {/* Petal 8 */}
        <path
          d="M50 50 C50 30, 80 10, 75 35 C70 60, 50 50, 50 50 Z"
          fill={colors.watercolor}
          fillOpacity="0.7"
          stroke={colors.cocoa}
          strokeWidth="1.2"
        />

        {/* Outer black stamens/dots ring */}
        <circle cx="50" cy="50" r="18" stroke={colors.cocoa} strokeWidth="1" strokeDasharray="3 3" />
        <g stroke={colors.softblack} strokeWidth="1.5">
          <line x1="50" y1="50" x2="42" y2="38" />
          <line x1="50" y1="50" x2="58" y2="38" />
          <line x1="50" y1="50" x2="38" y2="46" />
          <line x1="50" y1="50" x2="62" y2="46" />
          <line x1="50" y1="50" x2="40" y2="56" />
          <line x1="50" y1="50" x2="60" y2="56" />
          <line x1="50" y1="50" x2="46" y2="62" />
          <line x1="50" y1="50" x2="54" y2="62" />
        </g>
        <circle cx="42" cy="38" r="1.5" fill={colors.softblack} />
        <circle cx="58" cy="38" r="1.5" fill={colors.softblack} />
        <circle cx="38" cy="46" r="1.5" fill={colors.softblack} />
        <circle cx="62" cy="46" r="1.5" fill={colors.softblack} />
        <circle cx="40" cy="56" r="1.5" fill={colors.softblack} />
        <circle cx="60" cy="56" r="1.5" fill={colors.softblack} />
        <circle cx="46" cy="62" r="1.5" fill={colors.softblack} />
        <circle cx="54" cy="62" r="1.5" fill={colors.softblack} />

        {/* Large distinctive DARK core disk (multiply blend) */}
        <circle cx="50" cy="50" r="11" fill={colors.softblack} stroke={colors.cocoa} strokeWidth="1" />
        {/* Soft center texture on core */}
        <circle cx="50" cy="50" r="7" fill="#111111" />
        <circle cx="49" cy="49" r="2" fill={colors.sage} />
      </g>
    </svg>
  );
};

// 5. Flowing Silk Ribbon
export const SilkRibbon: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${24 * scale}cqw`, height: `${12 * scale}cqw`, ...style }}
      {...props}
    >
      {/* Left flowing tail */}
      <path
        d="M65 30 C45 25, 25 55, 10 40 C5 35, 15 28, 28 32 C45 38, 55 25, 65 30 Z"
        fill={colors.terracotta}
        stroke={colors.cocoa}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Right flowing tail */}
      <path
        d="M95 30 C115 25, 135 55, 150 40 C155 35, 145 28, 132 32 C115 38, 105 25, 95 30 Z"
        fill={colors.terracotta}
        stroke={colors.cocoa}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Left bow loop */}
      <path
        d="M80 30 C55 10, 48 45, 80 32 Z"
        fill={colors.rose}
        stroke={colors.cocoa}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Right bow loop */}
      <path
        d="M80 30 C105 10, 112 45, 80 32 Z"
        fill={colors.rose}
        stroke={colors.cocoa}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Center knot */}
      <rect
        x="73"
        y="24"
        width="14"
        height="12"
        rx="3"
        fill={colors.terracotta}
        stroke={colors.cocoa}
        strokeWidth="1.2"
      />
      {/* Wrinkles in knot */}
      <path d="M77 27 C79 30, 81 30, 83 27" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M77 33 C79 31, 81 31, 83 33" stroke={colors.cocoa} strokeWidth="0.8" />
    </svg>
  );
};

// 6. Ranunculus (Concentric precise petal spirals)
export const ElegantRanunculus: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${14 * scale}cqw`, height: `${14 * scale}cqw`, ...style }}
      {...props}
    >
      <circle cx="45" cy="45" r="40" fill={colors.watercolor} stroke={colors.cocoa} strokeWidth="1" />
      <circle cx="45" cy="45" r="33" fill={colors.blush} stroke={colors.cocoa} strokeWidth="1" />
      <circle cx="45" cy="45" r="26" fill={colors.rose} stroke={colors.cocoa} strokeWidth="1" />
      <circle cx="45" cy="45" r="19" fill={colors.candy} stroke={colors.cocoa} strokeWidth="0.8" />
      <circle cx="45" cy="45" r="13" fill={colors.butter} stroke={colors.cocoa} strokeWidth="0.8" />
      <circle cx="45" cy="45" r="7" fill={colors.sage} />
      {/* Petal dividing lines radiating out */}
      <path d="M45 5 L45 12" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M45 78 L45 85" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M5 45 L12 45" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M78 45 L85 45" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M17 17 L23 23" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M67 67 L73 73" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M73 17 L67 23" stroke={colors.cocoa} strokeWidth="0.8" />
      <path d="M23 67 L17 73" stroke={colors.cocoa} strokeWidth="0.8" />
    </svg>
  );
};

// 7. Ginkgo Leaf (Gold, ribbed fan)
export const GinkgoLeaf: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${13 * scale}cqw`, height: `${13 * scale}cqw`, ...style }}
      {...props}
    >
      {/* Stem */}
      <path d="M40 75 Q40 55 35 40" stroke={colors.cocoa} strokeWidth="1.5" fill="none" />
      {/* Leaf Fan */}
      <path
        d="M35 40 C20 40, 5 30, 10 15 C15 5, 30 12, 38 22 C39 23, 41 23, 42 22 C50 12, 65 5, 70 15 C75 30, 60 40, 45 40 L35 40 Z"
        fill={colors.butter}
        fillOpacity="0.9"
        stroke={colors.cocoa}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Ribbing lines */}
      <path d="M38 38 C28 28, 20 22, 16 19" stroke={colors.cocoa} strokeWidth="0.5" strokeOpacity="0.6" />
      <path d="M38 38 C32 26, 28 18, 28 14" stroke={colors.cocoa} strokeWidth="0.5" strokeOpacity="0.6" />
      <path d="M42 38 C48 26, 52 18, 52 14" stroke={colors.cocoa} strokeWidth="0.5" strokeOpacity="0.6" />
      <path d="M42 38 C52 28, 60 22, 64 19" stroke={colors.cocoa} strokeWidth="0.5" strokeOpacity="0.6" />
    </svg>
  );
};

// 8. Lavender Sprig
export const LavenderSprig: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 40 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${6 * scale}cqw`, height: `${21 * scale}cqw`, ...style }}
      {...props}
    >
      {/* Stem */}
      <path d="M20 135 L20 15" stroke={colors.cocoa} strokeWidth="1.2" strokeLinecap="round" />
      {/* Alternating floral beads */}
      <g stroke={colors.cocoa} strokeWidth="0.8">
        <path d="M15 15 C12 12, 28 12, 25 15 C22 18, 18 18, 15 15 Z" fill={colors.rose} />
        <path d="M14 30 C10 26, 30 26, 26 30 C22 34, 18 34, 14 30 Z" fill={colors.blush} />
        <path d="M15 45 C11 41, 29 41, 25 45 C21 49, 19 49, 15 45 Z" fill={colors.watercolor} />
        <path d="M13 60 C9 56, 31 56, 27 60 C23 64, 17 64, 13 60 Z" fill={colors.candy} />
        <path d="M16 75 C12 71, 28 71, 24 75 C20 79, 20 79, 16 75 Z" fill={colors.rose} />
        <path d="M14 90 C10 86, 30 86, 26 90 C22 94, 18 94, 14 90 Z" fill={colors.blush} />
        {/* Tiny green leaves at bottom */}
        <path d="M20 110 Q28 105 32 112" stroke={colors.cocoa} strokeWidth="1" fill="none" />
        <path d="M20 118 Q12 113 8 120" stroke={colors.cocoa} strokeWidth="1" fill="none" />
      </g>
    </svg>
  );
};

// 9. Tiny Baby's Breath flower
export const BabysBreath: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${6 * scale}cqw`, height: `${6 * scale}cqw`, ...style }}
      {...props}
    >
      {/* Tiny branched stems */}
      <path d="M20 40 C20 30, 10 20, 5 15" stroke={colors.cocoa} strokeWidth="0.8" fill="none" />
      <path d="M20 40 C20 30, 30 20, 35 15" stroke={colors.cocoa} strokeWidth="0.8" fill="none" />
      <path d="M20 40 L20 10" stroke={colors.cocoa} strokeWidth="0.8" fill="none" />
      {/* Tiny fluffy white flower circles */}
      <circle cx="5" cy="15" r="4" fill={colors.offwhite} stroke={colors.cocoa} strokeWidth="0.5" />
      <circle cx="5" cy="15" r="1.5" fill={colors.butter} />

      <circle cx="35" cy="15" r="4" fill={colors.offwhite} stroke={colors.cocoa} strokeWidth="0.5" />
      <circle cx="35" cy="15" r="1.5" fill={colors.butter} />

      <circle cx="20" cy="8" r="5" fill={colors.offwhite} stroke={colors.cocoa} strokeWidth="0.5" />
      <circle cx="20" cy="8" r="2" fill={colors.butter} />
    </svg>
  );
};

// 10. Pressed Flower / Butter Daisy
export const PressedDaisy: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${8 * scale}cqw`, height: `${8 * scale}cqw`, ...style }}
      {...props}
    >
      <g>
        {/* 5 Petals */}
        <circle cx="25" cy="14" r="9" fill={colors.butter} stroke={colors.cocoa} strokeWidth="0.8" />
        <circle cx="35" cy="22" r="9" fill={colors.butter} stroke={colors.cocoa} strokeWidth="0.8" />
        <circle cx="31" cy="34" r="9" fill={colors.butter} stroke={colors.cocoa} strokeWidth="0.8" />
        <circle cx="19" cy="34" r="9" fill={colors.butter} stroke={colors.cocoa} strokeWidth="0.8" />
        <circle cx="15" cy="22" r="9" fill={colors.butter} stroke={colors.cocoa} strokeWidth="0.8" />
        {/* Center */}
        <circle cx="25" cy="25" r="7" fill={colors.terracotta} stroke={colors.cocoa} strokeWidth="0.8" />
        <circle cx="25" cy="25" r="3" fill={colors.cocoa} />
      </g>
    </svg>
  );
};

// 11. Large full luxury bouquet (Slide 1 core)
export const LuxuryBouquet: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      {/* Stems extending from bottom */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 340 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        {/* Bundled stems */}
        <g stroke={colors.cocoa} strokeWidth="2.5" strokeLinecap="round">
          <line x1="170" y1="200" x2="150" y2="350" />
          <line x1="170" y1="200" x2="160" y2="360" />
          <line x1="170" y1="200" x2="175" y2="355" />
          <line x1="170" y1="200" x2="190" y2="345" />
          <line x1="170" y1="200" x2="140" y2="330" />
        </g>
      </svg>

      {/* Layered vector botanicals on top */}
      {/* Eucalyptus background wings */}
      <div className="absolute" style={{ transform: 'translate(-14cqw, -11cqw) rotate(-35deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(15cqw, -11cqw) rotate(35deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.2} />
      </div>

      {/* Baby's breath sprays */}
      <div className="absolute" style={{ transform: 'translate(-17cqw, -5cqw) rotate(-15deg)' }}>
        <BabysBreath colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(16cqw, -5cqw) rotate(15deg)' }}>
        <BabysBreath colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -17cqw)' }}>
        <BabysBreath colors={colors} scale={1.2} />
      </div>

      {/* Elegant Ranunculus (Yellow/Orange contrast) */}
      <div className="absolute" style={{ transform: 'translate(-11cqw, -9cqw)' }}>
        <ElegantRanunculus colors={colors} scale={1.0} />
      </div>
      <div className="absolute" style={{ transform: 'translate(11cqw, -9cqw)' }}>
        <ElegantRanunculus colors={colors} scale={1.0} />
      </div>

      {/* Anemone with DARK Center */}
      <div className="absolute" style={{ transform: 'translate(0cqw, -8cqw)', zIndex: 10 }}>
        <ElegantAnemone colors={colors} scale={1.1} />
      </div>

      {/* Elegant Peonies */}
      <div className="absolute" style={{ transform: 'translate(-8cqw, 2cqw) rotate(-10deg)', zIndex: 12 }}>
        <ElegantPeony colors={colors} scale={1.05} />
      </div>
      <div className="absolute" style={{ transform: 'translate(8cqw, 2cqw) rotate(10deg)', zIndex: 12 }}>
        <ElegantPeony colors={colors} scale={1.05} />
      </div>

      {/* Elegant Roses */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 8cqw)', zIndex: 15 }}>
        <ElegantRose colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-15cqw, 5cqw) rotate(-20deg)', zIndex: 11 }}>
        <ElegantRose colors={colors} scale={0.9} />
      </div>
      <div className="absolute" style={{ transform: 'translate(15cqw, 5cqw) rotate(20deg)', zIndex: 11 }}>
        <ElegantRose colors={colors} scale={0.9} />
      </div>

      {/* Butter Daisies tucked in */}
      <div className="absolute" style={{ transform: 'translate(-16cqw, -2cqw)', zIndex: 13 }}>
        <PressedDaisy colors={colors} scale={0.8} />
      </div>
      <div className="absolute" style={{ transform: 'translate(15cqw, -2cqw)', zIndex: 13 }}>
        <PressedDaisy colors={colors} scale={0.8} />
      </div>

      {/* Silk Ribbon tied on stems */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 26cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11b. Rose & Peony Garland Centerpiece
export const RosePeonyBouquet: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 340 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <g stroke={colors.cocoa} strokeWidth="2.5" strokeLinecap="round">
          <line x1="170" y1="200" x2="145" y2="355" />
          <line x1="170" y1="200" x2="165" y2="360" />
          <line x1="170" y1="200" x2="185" y2="350" />
        </g>
      </svg>
      {/* Background Rose Branches */}
      <div className="absolute" style={{ transform: 'translate(-14cqw, -8cqw) rotate(-25deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -8cqw) rotate(25deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      {/* Main Center Peony */}
      <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 12 }}>
        <ElegantPeony colors={colors} scale={1.35} />
      </div>
      {/* Flanking Grand Roses */}
      <div className="absolute" style={{ transform: 'translate(-12cqw, 4cqw) rotate(-15deg)', zIndex: 14 }}>
        <ElegantRose colors={colors} scale={1.25} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, 4cqw) rotate(15deg)', zIndex: 14 }}>
        <ElegantRose colors={colors} scale={1.25} />
      </div>
      {/* Top Rosebuds */}
      <div className="absolute" style={{ transform: 'translate(-6cqw, -14cqw) rotate(-10deg)', zIndex: 10 }}>
        <ElegantRose colors={colors} scale={0.75} />
      </div>
      <div className="absolute" style={{ transform: 'translate(6cqw, -14cqw) rotate(10deg)', zIndex: 10 }}>
        <ElegantRose colors={colors} scale={0.75} />
      </div>
      {/* Baby's Breath Accents */}
      <div className="absolute" style={{ transform: 'translate(-18cqw, 2cqw)' }}>
        <BabysBreath colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(18cqw, 2cqw)' }}>
        <BabysBreath colors={colors} scale={1.4} />
      </div>
      {/* Bottom Ribbon */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.2} />
      </div>
    </div>
  );
};

// 11c. Wildflower Meadow & Chamomile
export const WildflowerBouquet: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 340 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <g stroke={colors.cocoa} strokeWidth="2" strokeLinecap="round">
          <line x1="170" y1="180" x2="140" y2="350" />
          <line x1="170" y1="180" x2="160" y2="360" />
          <line x1="170" y1="180" x2="180" y2="355" />
          <line x1="170" y1="180" x2="195" y2="340" />
        </g>
      </svg>
      {/* Tall Lavender Sprigs */}
      <div className="absolute" style={{ transform: 'translate(-14cqw, -15cqw) rotate(-20deg)' }}>
        <LavenderSprig colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -15cqw) rotate(20deg)' }}>
        <LavenderSprig colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -18cqw)' }}>
        <LavenderSprig colors={colors} scale={1.2} />
      </div>
      {/* Eucalyptus Wings */}
      <div className="absolute" style={{ transform: 'translate(-16cqw, -5cqw) rotate(-40deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(16cqw, -5cqw) rotate(40deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      {/* Pressed Daisy Cluster */}
      <div className="absolute" style={{ transform: 'translate(-7cqw, -6cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(7cqw, -6cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 2cqw)', zIndex: 15 }}>
        <PressedDaisy colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-12cqw, 4cqw)', zIndex: 11 }}>
        <PressedDaisy colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, 4cqw)', zIndex: 11 }}>
        <PressedDaisy colors={colors} scale={1.1} />
      </div>
      {/* Yellow Ranunculus Accent */}
      <div className="absolute" style={{ transform: 'translate(0cqw, -10cqw)', zIndex: 10 }}>
        <ElegantRanunculus colors={colors} scale={1.1} />
      </div>
      {/* Silk Ribbon */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11d. Modern Anemone & Gold Ginkgo Fan
export const AnemoneGinkgoBouquet: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      {/* Gold Ginkgo Fan background */}
      <div className="absolute" style={{ transform: 'translate(-12cqw, -12cqw) rotate(-25deg)' }}>
        <GinkgoLeaf colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -12cqw) rotate(25deg) scaleX(-1)' }}>
        <GinkgoLeaf colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -16cqw)' }}>
        <GinkgoLeaf colors={colors} scale={1.4} />
      </div>
      {/* Eucalyptus Leaves */}
      <div className="absolute" style={{ transform: 'translate(-16cqw, 0cqw) rotate(-15deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(16cqw, 0cqw) rotate(15deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      {/* Focal Dark-Centered Anemone Flowers */}
      <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}>
        <ElegantAnemone colors={colors} scale={1.45} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-11cqw, 5cqw) rotate(-15deg)', zIndex: 12 }}>
        <ElegantAnemone colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(11cqw, 5cqw) rotate(15deg)', zIndex: 12 }}>
        <ElegantAnemone colors={colors} scale={1.1} />
      </div>
      {/* Soft Peony backer */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 10cqw)', zIndex: 10 }}>
        <ElegantPeony colors={colors} scale={1.1} />
      </div>
      {/* Silk Ribbon */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11e. Vintage Ranunculus & Peony Crown
export const RanunculusCrownBouquet: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      {/* Tuscan Arch / Crown background element */}
      <div className="absolute" style={{ transform: 'translate(0cqw, -16cqw)', opacity: 0.8 }}>
        <TuscanArch colors={colors} scale={1.6} />
      </div>
      {/* Circular arrangement of Ranunculus & Peonies */}
      <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}>
        <ElegantRanunculus colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-12cqw, -8cqw)', zIndex: 12 }}>
        <ElegantRanunculus colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -8cqw)', zIndex: 12 }}>
        <ElegantRanunculus colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-10cqw, 5cqw)', zIndex: 14 }}>
        <ElegantPeony colors={colors} scale={1.15} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, 5cqw)', zIndex: 14 }}>
        <ElegantPeony colors={colors} scale={1.15} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 9cqw)', zIndex: 16 }}>
        <ElegantRose colors={colors} scale={1.1} />
      </div>
      {/* Pressed Daisy highlights */}
      <div className="absolute" style={{ transform: 'translate(-16cqw, -2cqw)' }}>
        <PressedDaisy colors={colors} scale={0.9} />
      </div>
      <div className="absolute" style={{ transform: 'translate(16cqw, -2cqw)' }}>
        <PressedDaisy colors={colors} scale={0.9} />
      </div>
      {/* Silk Ribbon */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 25cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11f. Minimalist Eucalyptus & White Rose
export const MinimalEucalyptusBouquet: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      {/* Dominant sweeping Eucalyptus Branches */}
      <div className="absolute" style={{ transform: 'translate(-12cqw, -12cqw) rotate(-30deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -12cqw) rotate(30deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -16cqw) rotate(5deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.2} />
      </div>
      {/* Focal Grand White/Blush Rose */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 0cqw)', zIndex: 15 }}>
        <ElegantRose colors={colors} scale={1.5} />
      </div>
      {/* Small Rosebuds */}
      <div className="absolute" style={{ transform: 'translate(-9cqw, 8cqw) rotate(-15deg)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={0.85} />
      </div>
      <div className="absolute" style={{ transform: 'translate(9cqw, 8cqw) rotate(15deg)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={0.85} />
      </div>
      {/* Baby's breath accents */}
      <div className="absolute" style={{ transform: 'translate(-14cqw, 0cqw)' }}>
        <BabysBreath colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, 0cqw)' }}>
        <BabysBreath colors={colors} scale={1.2} />
      </div>
      {/* Silk Ribbon */}
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11g. Royal Dahlia & Cascading Ferns
export const RoyalDahliaCascade: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-14cqw, -10cqw) rotate(-35deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -10cqw) rotate(35deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -5cqw)', zIndex: 15 }}>
        <ElegantPeony colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw) rotate(-15deg)', zIndex: 12 }}>
        <ElegantRanunculus colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw) rotate(15deg)', zIndex: 12 }}>
        <ElegantRanunculus colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 10cqw)', zIndex: 10 }}>
        <ElegantRose colors={colors} scale={1.0} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11h. Spring Cherry Blossom & Sakura Petals
export const CherryBlossomBranch: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-8cqw, -14cqw) rotate(-15deg)' }}>
        <LavenderSprig colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(8cqw, -14cqw) rotate(15deg)' }}>
        <LavenderSprig colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-12cqw, -2cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -2cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 0cqw)', zIndex: 15 }}>
        <ElegantRose colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 12cqw)', zIndex: 10 }}>
        <PressedDaisy colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11i. Provencal Lavender & White Daisies
export const FrenchLavenderField: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-15cqw, -16cqw) rotate(-25deg)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(15cqw, -16cqw) rotate(25deg)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -18cqw)' }}>
        <LavenderSprig colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-8cqw, -4cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(8cqw, -4cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 4cqw)', zIndex: 15 }}>
        <PressedDaisy colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11j. Tropical Orchid Paradise & Palm Leaf
export const TropicalOrchidParadise: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-14cqw, -12cqw) rotate(-40deg)' }}>
        <GinkgoLeaf colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -12cqw) rotate(40deg) scaleX(-1)' }}>
        <GinkgoLeaf colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -6cqw)', zIndex: 15 }}>
        <ElegantAnemone colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 12 }}>
        <ElegantAnemone colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 12 }}>
        <ElegantAnemone colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11k. Boho Pampas & Golden Sunflower
export const BohoPampasSunflower: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-16cqw, -14cqw) rotate(-30deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(16cqw, -14cqw) rotate(30deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}>
        <ElegantRanunculus colors={colors} scale={1.7} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-12cqw, 4cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, 4cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11l. Tuscan Olive Branch & Lemon Blossom
export const TuscanOliveCitrus: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-14cqw, -12cqw) rotate(-25deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -12cqw) rotate(25deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -15cqw)' }}>
        <TuscanArch colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}>
        <PressedDaisy colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-10cqw, 5cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, 5cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11m. French Hydrangea Cloud
export const HydrangeaCloudCluster: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(0cqw, -6cqw)', zIndex: 12 }}>
        <ElegantPeony colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-12cqw, -2cqw)', zIndex: 14 }}>
        <ElegantPeony colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -2cqw)', zIndex: 14 }}>
        <ElegantPeony colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 4cqw)', zIndex: 16 }}>
        <BabysBreath colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11n. Gothic Crimson Rose & Berry Sprigs
export const GothicCrimsonRose: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-15cqw, -10cqw) rotate(-30deg)' }}>
        <LavenderSprig colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(15cqw, -10cqw) rotate(30deg)' }}>
        <LavenderSprig colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}>
        <ElegantRose colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw) rotate(-15deg)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw) rotate(15deg)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11o. Southern Magnolia Grace Bloom
export const MagnoliaGraceBloom: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-14cqw, -12cqw) rotate(-25deg)' }}>
        <GinkgoLeaf colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -12cqw) rotate(25deg) scaleX(-1)' }}>
        <GinkgoLeaf colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}>
        <ElegantPeony colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 10cqw)', zIndex: 12 }}>
        <BabysBreath colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11p. Sacred Lotus & Water Lily Pad
export const LotusZenSanctuary: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(0cqw, -12cqw)', opacity: 0.6 }}>
        <TuscanArch colors={colors} scale={1.7} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}>
        <ElegantAnemone colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-12cqw, 5cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, 5cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11q. Wild Scarlet Poppy & Wheat Stalks
export const PoppyScarletJoy: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-15cqw, -15cqw) rotate(-25deg)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(15cqw, -15cqw) rotate(25deg)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}>
        <ElegantAnemone colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11r. Triple Coral Peony & Flowing Ribbon
export const PeonyBlushRibbon: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-14cqw, -8cqw) rotate(-20deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -8cqw) rotate(20deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -6cqw)', zIndex: 16 }}>
        <ElegantPeony colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-10cqw, 3cqw)', zIndex: 14 }}>
        <ElegantPeony colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, 3cqw)', zIndex: 14 }}>
        <ElegantPeony colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.3} />
      </div>
    </div>
  );
};

// 11s. Harvest Golden Marigold & Dried Botanicals
export const AutumnMarigoldWreath: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-14cqw, -14cqw) rotate(-30deg)' }}>
        <GinkgoLeaf colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -14cqw) rotate(30deg) scaleX(-1)' }}>
        <GinkgoLeaf colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}>
        <ElegantRanunculus colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw)', zIndex: 12 }}>
        <ElegantRanunculus colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw)', zIndex: 12 }}>
        <ElegantRanunculus colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11t. Sky Blue Delphinium & White Cosmos
export const BlueDelphiniumSpire: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-12cqw, -16cqw)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -16cqw)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -18cqw)' }}>
        <LavenderSprig colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}>
        <PressedDaisy colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-9cqw, 5cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(9cqw, 5cqw)', zIndex: 12 }}>
        <PressedDaisy colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11u. Hanging Violet Wisteria & Soft Vines
export const WisteriaWaterfall: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-12cqw, -14cqw) rotate(-15deg)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -14cqw) rotate(15deg)' }}>
        <LavenderSprig colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-14cqw, -2cqw) rotate(-40deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -2cqw) rotate(40deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 0cqw)', zIndex: 15 }}>
        <ElegantPeony colors={colors} scale={1.4} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.0} />
      </div>
    </div>
  );
};

// 11v. Pastel Sweet Pea & Tendrils
export const SweetPeaPastel: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-10cqw, -14cqw) rotate(-20deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, -14cqw) rotate(20deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-8cqw, -4cqw)', zIndex: 14 }}>
        <PressedDaisy colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(8cqw, -4cqw)', zIndex: 14 }}>
        <PressedDaisy colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 4cqw)', zIndex: 16 }}>
        <ElegantRose colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11w. Blush King Protea & Silver Leaves
export const ProteaKingExotic: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-14cqw, -12cqw) rotate(-35deg)' }}>
        <GinkgoLeaf colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(14cqw, -12cqw) rotate(35deg) scaleX(-1)' }}>
        <GinkgoLeaf colors={colors} scale={1.6} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 16 }}>
        <ElegantAnemone colors={colors} scale={1.7} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-10cqw, 6cqw)', zIndex: 12 }}>
        <BabysBreath colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, 6cqw)', zIndex: 12 }}>
        <BabysBreath colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11x. Royal Pink Camellia & Gold Filigree
export const CamelliaBlossomCrown: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(0cqw, -14cqw)', opacity: 0.85 }}>
        <CrownSeal colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}>
        <ElegantRose colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw)', zIndex: 12 }}>
        <ElegantPeony colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw)', zIndex: 12 }}>
        <ElegantPeony colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11y. Spring Dutch Tulip & Fresh Stem Spray
export const TulipDutchGarden: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-12cqw, -14cqw) rotate(-15deg)' }}>
        <LavenderSprig colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -14cqw) rotate(15deg)' }}>
        <LavenderSprig colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -5cqw)', zIndex: 15 }}>
        <ElegantRanunculus colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-9cqw, 3cqw) rotate(-10deg)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(9cqw, 3cqw) rotate(10deg)', zIndex: 12 }}>
        <ElegantRose colors={colors} scale={1.1} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.1} />
      </div>
    </div>
  );
};

// 11z. Heritage Ruffled Carnation & Fine Lace
export const CarnationLaceVintage: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: `${55 * scale}cqw`,
        height: `${60 * scale}cqw`,
        ...style,
      }}
      className="flex items-center justify-center"
      {...props}
    >
      <div className="absolute" style={{ transform: 'translate(-12cqw, -12cqw) rotate(-25deg)' }}>
        <EucalyptusBranch colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(12cqw, -12cqw) rotate(25deg) scaleX(-1)' }}>
        <EucalyptusBranch colors={colors} scale={1.3} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 16 }}>
        <ElegantPeony colors={colors} scale={1.5} />
      </div>
      <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 13 }}>
        <PressedDaisy colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 13 }}>
        <PressedDaisy colors={colors} scale={1.2} />
      </div>
      <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}>
        <SilkRibbon colors={colors} scale={1.2} />
      </div>
    </div>
  );
};

// 11aa. Jasmine Star Garland & Sweet Buds
export const JasmineStarGarland: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-16cqw, -14cqw) rotate(-20deg)' }}><EucalyptusBranch colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(16cqw, -14cqw) rotate(20deg) scaleX(-1)' }}><EucalyptusBranch colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -6cqw)', zIndex: 15 }}><PressedDaisy colors={colors} scale={1.7} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 2cqw)', zIndex: 13 }}><PressedDaisy colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 2cqw)', zIndex: 13 }}><PressedDaisy colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 8cqw)', zIndex: 12 }}><BabysBreath colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11ab. Golden Sunflower & Sunset Rays
export const SunflowerSunsetBurst: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-14cqw, -12cqw) rotate(-30deg)' }}><GinkgoLeaf colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(14cqw, -12cqw) rotate(30deg) scaleX(-1)' }}><GinkgoLeaf colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 16 }}><ElegantRanunculus colors={colors} scale={1.75} /></div>
    <div className="absolute" style={{ transform: 'translate(-12cqw, 5cqw)', zIndex: 13 }}><PressedDaisy colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(12cqw, 5cqw)', zIndex: 13 }}><PressedDaisy colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.2} /></div>
  </div>
);

// 11ac. Royal Iris & Velvet Amethyst
export const IrisRoyalAmethyst: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-10cqw, -16cqw) rotate(-15deg)' }}><LavenderSprig colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, -16cqw) rotate(15deg)' }}><LavenderSprig colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -5cqw)', zIndex: 16 }}><ElegantAnemone colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw)', zIndex: 13 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw)', zIndex: 13 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11ad. Coral Flame Hibiscus & Island Breeze
export const HibiscusCoralFlame: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-15cqw, -12cqw) rotate(-35deg)' }}><GinkgoLeaf colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(15cqw, -12cqw) rotate(35deg) scaleX(-1)' }}><GinkgoLeaf colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 16 }}><ElegantRose colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 5cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.15} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 5cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.15} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11ae. Golden Spring Daffodil & Morning Dew
export const DaffodilGoldenSpring: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-12cqw, -14cqw) rotate(-20deg)' }}><EucalyptusBranch colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(12cqw, -14cqw) rotate(20deg) scaleX(-1)' }}><EucalyptusBranch colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -5cqw)', zIndex: 15 }}><ElegantRanunculus colors={colors} scale={1.55} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 3cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 3cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.0} /></div>
  </div>
);

// 11af. Pink Azalea Cluster & Soft Petal Cloud
export const AzaleaPinkCluster: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(0cqw, -6cqw)', zIndex: 14 }}><ElegantPeony colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, -2cqw)', zIndex: 13 }}><ElegantRose colors={colors} scale={1.15} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, -2cqw)', zIndex: 13 }}><ElegantRose colors={colors} scale={1.15} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 6cqw)', zIndex: 15 }}><BabysBreath colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11ag. Sky Blue Forget-Me-Not & Soft Ferns
export const ForgetMeNotBlue: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-14cqw, -14cqw)' }}><LavenderSprig colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(14cqw, -14cqw)' }}><LavenderSprig colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}><PressedDaisy colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(-9cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(9cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.0} /></div>
  </div>
);

// 11ah. Bird of Paradise & Exotic Sun Fan
export const BirdOfParadiseSun: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-16cqw, -14cqw) rotate(-40deg)' }}><GinkgoLeaf colors={colors} scale={1.7} /></div>
    <div className="absolute" style={{ transform: 'translate(16cqw, -14cqw) rotate(40deg) scaleX(-1)' }}><GinkgoLeaf colors={colors} scale={1.7} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -5cqw)', zIndex: 16 }}><ElegantAnemone colors={colors} scale={1.65} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 5cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 5cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.2} /></div>
  </div>
);

// 11ai. Velvet Violet Wreath & Antique Filigree
export const VioletVelvetWreath: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(0cqw, -14cqw)', opacity: 0.8 }}><TuscanArch colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -3cqw)', zIndex: 15 }}><ElegantRose colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw)', zIndex: 12 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw)', zIndex: 12 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11aj. Silver Eucalyptus & Fluffy Cotton Pod
export const EucalyptusCottonPod: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-14cqw, -14cqw) rotate(-35deg)' }}><EucalyptusBranch colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(14cqw, -14cqw) rotate(35deg) scaleX(-1)' }}><EucalyptusBranch colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}><BabysBreath colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 2cqw)', zIndex: 16 }}><PressedDaisy colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.0} /></div>
  </div>
);

// 11ak. Gardenia Ivory Silk & Velvet Leaves
export const GardeniaIvorySilk: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-12cqw, -10cqw) rotate(-25deg)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(12cqw, -10cqw) rotate(25deg) scaleX(-1)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 16 }}><ElegantRose colors={colors} scale={1.65} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 5cqw)', zIndex: 12 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 5cqw)', zIndex: 12 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11al. Peach Sorbet Dahlia & Golden Berries
export const DahliaPeachSorbet: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-14cqw, -12cqw) rotate(-20deg)' }}><GinkgoLeaf colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(14cqw, -12cqw) rotate(20deg) scaleX(-1)' }}><GinkgoLeaf colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -5cqw)', zIndex: 16 }}><ElegantPeony colors={colors} scale={1.55} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11am. Purple Meadow Aster & Wild Thistle
export const AsterPurpleMeadow: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-14cqw, -16cqw) rotate(-25deg)' }}><LavenderSprig colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(14cqw, -16cqw) rotate(25deg)' }}><LavenderSprig colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}><PressedDaisy colors={colors} scale={1.65} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11an. Blush Anemone & Flowing Chiffon Ribbon
export const AnemoneBlushRibbon: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-12cqw, -10cqw) rotate(-20deg)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(12cqw, -10cqw) rotate(20deg) scaleX(-1)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -5cqw)', zIndex: 16 }}><ElegantAnemone colors={colors} scale={1.6} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 3cqw)', zIndex: 13 }}><ElegantRose colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 3cqw)', zIndex: 13 }}><ElegantRose colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.3} /></div>
  </div>
);

// 11ao. Golden Honey Alstroemeria Spray
export const AlstroemeriaHoneySpray: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-14cqw, -12cqw) rotate(-25deg)' }}><GinkgoLeaf colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(14cqw, -12cqw) rotate(25deg) scaleX(-1)' }}><GinkgoLeaf colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}><ElegantRanunculus colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11ap. Yellow Freesia & Spring Breeze
export const FreesiaYellowBreeze: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-10cqw, -16cqw) rotate(-15deg)' }}><LavenderSprig colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, -16cqw) rotate(15deg)' }}><LavenderSprig colors={colors} scale={1.4} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}><ElegantRanunculus colors={colors} scale={1.45} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.0} /></div>
  </div>
);

// 11aq. Buttercup Golden Glow & Wild Moss
export const ButtercupGoldenGlow: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-14cqw, -14cqw) rotate(-25deg)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(14cqw, -14cqw) rotate(25deg) scaleX(-1)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 15 }}><PressedDaisy colors={colors} scale={1.65} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11ar. Sapphire Cornflower & Pearl Crown
export const CornflowerSapphireCrown: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(0cqw, -14cqw)', opacity: 0.85 }}><CrownSeal colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -2cqw)', zIndex: 15 }}><ElegantAnemone colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw)', zIndex: 12 }}><PressedDaisy colors={colors} scale={1.2} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11as. Winter Hellebore Rose & Frost Leaves
export const HelleboreWinterRose: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(-12cqw, -12cqw) rotate(-20deg)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(12cqw, -12cqw) rotate(20deg) scaleX(-1)' }}><EucalyptusBranch colors={colors} scale={1.3} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -4cqw)', zIndex: 16 }}><ElegantRose colors={colors} scale={1.55} /></div>
    <div className="absolute" style={{ transform: 'translate(-10cqw, 4cqw)', zIndex: 13 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(10cqw, 4cqw)', zIndex: 13 }}><ElegantPeony colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.1} /></div>
  </div>
);

// 11at. Golden Blossom & Fine Arch Filigree
export const BlossomGoldFiligree: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => (
  <div style={{ position: 'relative', width: `${55 * scale}cqw`, height: `${60 * scale}cqw`, ...style }} className="flex items-center justify-center" {...props}>
    <div className="absolute" style={{ transform: 'translate(0cqw, -15cqw)' }}><TuscanArch colors={colors} scale={1.7} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, -3cqw)', zIndex: 16 }}><ElegantPeony colors={colors} scale={1.5} /></div>
    <div className="absolute" style={{ transform: 'translate(-11cqw, 4cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(11cqw, 4cqw)', zIndex: 13 }}><ElegantRanunculus colors={colors} scale={1.1} /></div>
    <div className="absolute" style={{ transform: 'translate(0cqw, 24cqw)', zIndex: 20 }}><SilkRibbon colors={colors} scale={1.2} /></div>
  </div>
);

// Universal Flower Centerpiece Renderer
export const FlowerCenterpiece: React.FC<VectorProps & { design?: string }> = ({ colors, scale = 1, design = 'luxury_bouquet', style, ...props }) => {
  switch (design) {
    case 'rose_peony_duo':
      return <RosePeonyBouquet colors={colors} scale={scale} style={style} {...props} />;
    case 'wildflower_meadow':
      return <WildflowerBouquet colors={colors} scale={scale} style={style} {...props} />;
    case 'golden_anemone':
      return <AnemoneGinkgoBouquet colors={colors} scale={scale} style={style} {...props} />;
    case 'vintage_ranunculus':
      return <RanunculusCrownBouquet colors={colors} scale={scale} style={style} {...props} />;
    case 'minimal_eucalyptus':
      return <MinimalEucalyptusBouquet colors={colors} scale={scale} style={style} {...props} />;
    case 'royal_dahlia_cascade':
      return <RoyalDahliaCascade colors={colors} scale={scale} style={style} {...props} />;
    case 'cherry_blossom_branch':
      return <CherryBlossomBranch colors={colors} scale={scale} style={style} {...props} />;
    case 'french_lavender_field':
      return <FrenchLavenderField colors={colors} scale={scale} style={style} {...props} />;
    case 'tropical_orchid_paradise':
      return <TropicalOrchidParadise colors={colors} scale={scale} style={style} {...props} />;
    case 'boho_pampas_sunflower':
      return <BohoPampasSunflower colors={colors} scale={scale} style={style} {...props} />;
    case 'tuscan_olive_citrus':
      return <TuscanOliveCitrus colors={colors} scale={scale} style={style} {...props} />;
    case 'hydrangea_cloud_cluster':
      return <HydrangeaCloudCluster colors={colors} scale={scale} style={style} {...props} />;
    case 'gothic_crimson_rose':
      return <GothicCrimsonRose colors={colors} scale={scale} style={style} {...props} />;
    case 'magnolia_grace_bloom':
      return <MagnoliaGraceBloom colors={colors} scale={scale} style={style} {...props} />;
    case 'lotus_zen_sanctuary':
      return <LotusZenSanctuary colors={colors} scale={scale} style={style} {...props} />;
    case 'poppy_scarlet_joy':
      return <PoppyScarletJoy colors={colors} scale={scale} style={style} {...props} />;
    case 'peony_blush_ribbon':
      return <PeonyBlushRibbon colors={colors} scale={scale} style={style} {...props} />;
    case 'autumn_marigold_wreath':
      return <AutumnMarigoldWreath colors={colors} scale={scale} style={style} {...props} />;
    case 'blue_delphinium_spire':
      return <BlueDelphiniumSpire colors={colors} scale={scale} style={style} {...props} />;
    case 'wisteria_waterfall':
      return <WisteriaWaterfall colors={colors} scale={scale} style={style} {...props} />;
    case 'sweet_pea_pastel':
      return <SweetPeaPastel colors={colors} scale={scale} style={style} {...props} />;
    case 'protea_king_exotic':
      return <ProteaKingExotic colors={colors} scale={scale} style={style} {...props} />;
    case 'camellia_blossom_crown':
      return <CamelliaBlossomCrown colors={colors} scale={scale} style={style} {...props} />;
    case 'tulip_dutch_garden':
      return <TulipDutchGarden colors={colors} scale={scale} style={style} {...props} />;
    case 'carnation_lace_vintage':
      return <CarnationLaceVintage colors={colors} scale={scale} style={style} {...props} />;
    case 'jasmine_star_garland':
      return <JasmineStarGarland colors={colors} scale={scale} style={style} {...props} />;
    case 'sunflower_sunset_burst':
      return <SunflowerSunsetBurst colors={colors} scale={scale} style={style} {...props} />;
    case 'iris_royal_amethyst':
      return <IrisRoyalAmethyst colors={colors} scale={scale} style={style} {...props} />;
    case 'hibiscus_coral_flame':
      return <HibiscusCoralFlame colors={colors} scale={scale} style={style} {...props} />;
    case 'daffodil_golden_spring':
      return <DaffodilGoldenSpring colors={colors} scale={scale} style={style} {...props} />;
    case 'azalea_pink_cluster':
      return <AzaleaPinkCluster colors={colors} scale={scale} style={style} {...props} />;
    case 'forget_me_not_blue':
      return <ForgetMeNotBlue colors={colors} scale={scale} style={style} {...props} />;
    case 'bird_of_paradise_sun':
      return <BirdOfParadiseSun colors={colors} scale={scale} style={style} {...props} />;
    case 'violet_velvet_wreath':
      return <VioletVelvetWreath colors={colors} scale={scale} style={style} {...props} />;
    case 'eucalyptus_cotton_pod':
      return <EucalyptusCottonPod colors={colors} scale={scale} style={style} {...props} />;
    case 'gardenia_ivory_silk':
      return <GardeniaIvorySilk colors={colors} scale={scale} style={style} {...props} />;
    case 'dahlia_peach_sorbet':
      return <DahliaPeachSorbet colors={colors} scale={scale} style={style} {...props} />;
    case 'aster_purple_meadow':
      return <AsterPurpleMeadow colors={colors} scale={scale} style={style} {...props} />;
    case 'anemone_blush_ribbon':
      return <AnemoneBlushRibbon colors={colors} scale={scale} style={style} {...props} />;
    case 'alstroemeria_honey_spray':
      return <AlstroemeriaHoneySpray colors={colors} scale={scale} style={style} {...props} />;
    case 'freesia_yellow_breeze':
      return <FreesiaYellowBreeze colors={colors} scale={scale} style={style} {...props} />;
    case 'buttercup_golden_glow':
      return <ButtercupGoldenGlow colors={colors} scale={scale} style={style} {...props} />;
    case 'cornflower_sapphire_crown':
      return <CornflowerSapphireCrown colors={colors} scale={scale} style={style} {...props} />;
    case 'hellebore_winter_rose':
      return <HelleboreWinterRose colors={colors} scale={scale} style={style} {...props} />;
    case 'blossom_gold_filigree':
      return <BlossomGoldFiligree colors={colors} scale={scale} style={style} {...props} />;
    case 'luxury_bouquet':
    default:
      return <LuxuryBouquet colors={colors} scale={scale} style={style} {...props} />;
  }
};

// 12. Gold Corner Filigree for Luxury Themes
export const CornerFiligree: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  const stroke = colors.borderOverride || colors.terracotta || '#D4AF37';
  return (
    <svg
      viewBox="0 0 70 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${11 * scale}cqw`, height: `${11 * scale}cqw`, ...style }}
      {...props}
    >
      <path d="M5 5 L65 5 L65 15 L15 15 L15 65 L5 65 Z" fill={stroke} opacity="0.15" />
      <path d="M5 5 L65 5 M5 5 L5 65 M12 12 L55 12 M12 12 L12 55" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 25 C15 25, 25 15, 25 5" stroke={stroke} strokeWidth="1.2" fill="none" />
      <circle cx="18" cy="18" r="3" fill={stroke} />
      <circle cx="32" cy="8" r="2" fill={stroke} />
      <circle cx="8" cy="32" r="2" fill={stroke} />
    </svg>
  );
};

// 13. Vintage Wax Seal Badge
export const WaxSealBadge: React.FC<VectorProps> = ({ colors, scale = 1, text = 'GV ATELIER', style, ...props }) => {
  return (
    <svg
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${14 * scale}cqw`, height: `${14 * scale}cqw`, ...style }}
      {...props}
    >
      <circle cx="45" cy="45" r="40" fill={colors.terracotta} stroke={colors.cocoa} strokeWidth="1.5" />
      <circle cx="45" cy="45" r="34" fill={colors.cocoa} />
      <circle cx="45" cy="45" r="32" stroke={colors.butter} strokeWidth="1" strokeDasharray="3 3" />
      <text
        x="45"
        y="42"
        textAnchor="middle"
        fill={colors.butter}
        fontSize="9"
        fontFamily="Cinzel, serif"
        fontWeight="bold"
        letterSpacing="2"
      >
        GV
      </text>
      <text
        x="45"
        y="53"
        textAnchor="middle"
        fill={colors.offwhite}
        fontSize="7"
        fontFamily="Tenor Sans, sans-serif"
        letterSpacing="1.5"
      >
        ATELIER
      </text>
    </svg>
  );
};

// 14. Crown Seal for Royal Themes
export const CrownSeal: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  const gold = colors.borderOverride || colors.butter || '#D4AF37';
  return (
    <svg
      viewBox="0 0 80 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${13 * scale}cqw`, height: `${8 * scale}cqw`, ...style }}
      {...props}
    >
      <path d="M10 40 L15 15 L30 28 L40 8 L50 28 L65 15 L70 40 Z" fill={gold} opacity="0.85" stroke={colors.cocoa} strokeWidth="1.2" />
      <rect x="10" y="40" width="60" height="6" rx="2" fill={colors.cocoa} />
      <circle cx="15" cy="12" r="3" fill={gold} />
      <circle cx="40" cy="5" r="4" fill={gold} />
      <circle cx="65" cy="12" r="3" fill={gold} />
      <circle cx="30" cy="28" r="2.5" fill={colors.rose} />
      <circle cx="50" cy="28" r="2.5" fill={colors.rose} />
    </svg>
  );
};

// 15. Fleur-de-Lis for Vintage French Parchment
export const FleurDeLis: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 60 65"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${9 * scale}cqw`, height: `${10 * scale}cqw`, ...style }}
      {...props}
    >
      {/* Central petal */}
      <path d="M30 5 C25 20, 20 35, 30 50 C40 35, 35 20, 30 5 Z" fill={colors.cocoa} />
      {/* Left petal */}
      <path d="M30 35 C15 20, 5 30, 10 42 C15 48, 25 40, 30 45 Z" fill={colors.terracotta} stroke={colors.cocoa} strokeWidth="1" />
      {/* Right petal */}
      <path d="M30 35 C45 20, 55 30, 50 42 C45 48, 35 40, 30 45 Z" fill={colors.terracotta} stroke={colors.cocoa} strokeWidth="1" />
      {/* Horizontal ring */}
      <rect x="18" y="44" width="24" height="4" rx="1.5" fill={colors.butter} stroke={colors.cocoa} strokeWidth="1" />
      {/* Base */}
      <path d="M22 48 C20 58, 40 58, 38 48 Z" fill={colors.cocoa} />
    </svg>
  );
};

// 16. Tuscan Arch SVG Header
export const TuscanArch: React.FC<VectorProps> = ({ colors, scale = 1, style, ...props }) => {
  return (
    <svg
      viewBox="0 0 70 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${11 * scale}cqw`, height: `${9 * scale}cqw`, ...style }}
      {...props}
    >
      <path d="M10 55 L10 30 C10 15, 60 15, 60 30 L60 55" stroke={colors.terracotta} strokeWidth="2.5" fill="none" />
      <path d="M18 55 L18 32 C18 20, 52 20, 52 32 L52 55" stroke={colors.cocoa} strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <circle cx="35" cy="22" r="5" fill={colors.sage} />
    </svg>
  );
};

