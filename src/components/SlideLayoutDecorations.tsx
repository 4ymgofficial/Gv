import React from 'react';
import { BrandColors, IllustrationPlacement, PhotoPlacement } from '../types';
import { getFloralPhoto } from '../data/floralPhotos';

/**
 * Builds a clean, infinitely crisp SVG path for a scalloped postage-stamp rectangle.
 * Guaranteed crisp in both live browser previews and 2x SSAA html-to-image exports.
 */
export function buildScallopedStampPath(
  width = 800,
  height = 960,
  inset = 18,
  scallopCountX = 16,
  scallopCountY = 20
): string {
  const x0 = inset;
  const y0 = inset;
  const w = width - inset * 2;
  const h = height - inset * 2;

  const stepX = w / scallopCountX;
  const rx = stepX * 0.34;
  const ry = rx;

  const stepY = h / scallopCountY;
  const rySide = stepY * 0.34;
  const rxSide = rySide;

  const parts: string[] = [`M ${x0} ${y0}`];

  // Top edge (left -> right): inward circular cutouts
  for (let i = 0; i < scallopCountX; i++) {
    const segStart = x0 + i * stepX;
    const midLeft = segStart + stepX * 0.16;
    const midRight = segStart + stepX * 0.84;
    const segEnd = segStart + stepX;
    parts.push(`L ${midLeft.toFixed(2)} ${y0}`);
    parts.push(`A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 0 0 ${midRight.toFixed(2)} ${y0}`);
    parts.push(`L ${segEnd.toFixed(2)} ${y0}`);
  }

  // Right edge (top -> bottom)
  for (let i = 0; i < scallopCountY; i++) {
    const segStart = y0 + i * stepY;
    const midTop = segStart + stepY * 0.16;
    const midBot = segStart + stepY * 0.84;
    const segEnd = segStart + stepY;
    parts.push(`L ${x0 + w} ${midTop.toFixed(2)}`);
    parts.push(`A ${rxSide.toFixed(2)} ${rySide.toFixed(2)} 0 0 0 ${x0 + w} ${midBot.toFixed(2)}`);
    parts.push(`L ${x0 + w} ${segEnd.toFixed(2)}`);
  }

  // Bottom edge (right -> left)
  for (let i = 0; i < scallopCountX; i++) {
    const segStart = x0 + w - i * stepX;
    const midRight = segStart - stepX * 0.16;
    const midLeft = segStart - stepX * 0.84;
    const segEnd = segStart - stepX;
    parts.push(`L ${midRight.toFixed(2)} ${y0 + h}`);
    parts.push(`A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 0 0 ${midLeft.toFixed(2)} ${y0 + h}`);
    parts.push(`L ${segEnd.toFixed(2)} ${y0 + h}`);
  }

  // Left edge (bottom -> top)
  for (let i = 0; i < scallopCountY; i++) {
    const segStart = y0 + h - i * stepY;
    const midBot = segStart - stepY * 0.16;
    const midTop = segStart - stepY * 0.84;
    const segEnd = segStart - stepY;
    parts.push(`L ${x0} ${midBot.toFixed(2)}`);
    parts.push(`A ${rxSide.toFixed(2)} ${rySide.toFixed(2)} 0 0 0 ${x0} ${midTop.toFixed(2)}`);
    parts.push(`L ${x0} ${segEnd.toFixed(2)}`);
  }

  parts.push('Z');
  return parts.join(' ');
}

export const CornerFlowerDoodle: React.FC<{
  stroke?: string;
  sizeCqw?: number;
  className?: string;
}> = ({ stroke = '#FAF2E8', sizeCqw = 9, className = '' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: `${sizeCqw}cqw`, height: `${sizeCqw}cqw` }}
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <g stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 43 C44 20, 32 14, 39 8 C46 3, 55 12, 50 43 Z" />
      <path d="M55 46 C72 28, 84 26, 87 35 C90 43, 74 52, 55 46 Z" />
      <path d="M53 53 C72 62, 80 76, 71 83 C63 89, 53 75, 53 53 Z" />
      <path d="M46 53 C42 74, 30 85, 22 79 C15 73, 27 59, 46 53 Z" />
      <path d="M44 46 C26 42, 14 31, 19 22 C24 14, 39 27, 44 46 Z" />
      <circle cx="50" cy="49" r="5" fill={stroke} fillOpacity="0.22" />
      <path d="M50 49 L48 25 M50 49 L70 39 M50 49 L64 68 M50 49 L32 65 M50 49 L30 33" strokeOpacity="0.58" strokeWidth="1.2" />
    </g>
  </svg>
);

export const EmbossedWaxSeal: React.FC<{
  colors: BrandColors;
  sizeCqw?: number;
  label?: string;
}> = ({ colors, sizeCqw = 8.4, label = '02·14' }) => {
  const uid = React.useId().replace(/:/g, '');
  const deep = colors.deepAccent || '#861922';
  const bright = colors.terracotta || '#B95459';
  const gold = colors.metallicAccent || '#B8965A';

  return (
    <svg
      viewBox="0 0 120 120"
      style={{ width: `${sizeCqw}cqw`, height: `${sizeCqw}cqw` }}
      className="pointer-events-none select-none shrink-0 drop-shadow-md"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`waxGrad_${uid}`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor={bright} />
          <stop offset="55%" stopColor={deep} />
          <stop offset="100%" stopColor="#460911" />
        </radialGradient>
      </defs>
      {/* Organic uneven poured wax perimeter */}
      <path
        d="M60 7 C74 6, 86 11, 95 20 C105 28, 113 40, 113 55 C114 70, 108 86, 98 96 C88 107, 74 114, 59 113 C44 114, 31 108, 22 97 C12 87, 6 73, 7 58 C6 43, 13 28, 24 19 C34 10, 46 8, 60 7 Z"
        fill={`url(#waxGrad_${uid})`}
        stroke="#3A060B"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="60" r="39" fill="none" stroke={gold} strokeWidth="1.4" strokeOpacity="0.7" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#FAF2E8" strokeWidth="0.9" strokeOpacity="0.4" />
      {/* Mini engraved heart crest */}
      <path
        d="M60 41 C56 34, 46 37, 49 45 C52 51, 60 56, 60 56 C60 56, 68 51, 71 45 C74 37, 64 34, 60 41 Z"
        fill="#FAF2E8"
        fillOpacity="0.9"
      />
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fill="#FAF2E8"
        fontFamily="'Times New Roman', Times, serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="1.6"
      >
        {label}
      </text>
      <text
        x="60"
        y="89"
        textAnchor="middle"
        fill={gold}
        fontFamily="'Times New Roman', Times, serif"
        fontSize="8"
        fontWeight="700"
        letterSpacing="2"
      >
        G · V
      </text>
    </svg>
  );
};

export const ValentineDualPostageStamps: React.FC<{
  colors: BrandColors;
  scaleMod?: number;
}> = ({ colors, scaleMod = 1 }) => {
  const crimson = colors.deepAccent || '#861922';
  const rose = colors.terracotta || '#B95459';
  const blush = colors.mutedAccent || '#E7B6BC';
  const gold = colors.metallicAccent || '#B8965A';
  const cream = '#FAF2E8';

  return (
    <div
      className="flex items-center gap-[1.0cqw] shrink-0 select-none"
      style={{ transform: `scale(${scaleMod})`, transformOrigin: 'top right' }}
    >
      {/* Stamp 1: Couture Layered Heart Rose Postage */}
      <svg
        viewBox="0 0 110 138"
        style={{ width: '9.4cqw', height: '11.8cqw' }}
        className="drop-shadow-sm -rotate-2"
        aria-hidden="true"
      >
        <path d={buildScallopedStampPath(110, 138, 4, 8, 10)} fill={crimson} />
        <rect x="10" y="10" width="90" height="118" fill={cream} />
        <rect x="13" y="13" width="84" height="112" fill="none" stroke={gold} strokeWidth="0.9" strokeOpacity="0.7" />
        {/* Engraved diamond corners */}
        <path d="M18 18 L21 15 L24 18 L21 21 Z" fill={gold} />
        <path d="M86 18 L89 15 L92 18 L89 21 Z" fill={gold} />
        {/* Botanical sprigs */}
        <path d="M35 96 C25 78, 21 58, 30 40" stroke={blush} strokeWidth="1.6" fill="none" />
        <path d="M75 96 C85 78, 89 58, 80 40" stroke={blush} strokeWidth="1.6" fill="none" />
        {/* Stacked romantic hearts */}
        <path d="M55 24 C51 18, 44 21, 47 26 C50 30, 55 33, 55 33 C55 33, 60 30, 63 26 C66 21, 59 18, 55 24 Z" fill={crimson} />
        <path d="M55 39 C49 31, 40 36, 44 43 C48 49, 55 53, 55 53 C55 53, 62 49, 66 43 C70 36, 61 31, 55 39 Z" fill={rose} />
        {/* Center layered heart */}
        <path d="M55 62 C44 48, 25 56, 32 72 C39 86, 55 95, 55 95 C55 95, 71 86, 78 72 C85 56, 66 48, 55 62 Z" fill={blush} />
        <path d="M55 60 C47 50, 34 55, 39 67 C43 76, 55 83, 55 83 C55 83, 67 76, 71 67 C76 55, 63 50, 55 60 Z" fill={crimson} />
        <line x1="22" y1="104" x2="88" y2="104" stroke={gold} strokeWidth="0.7" strokeOpacity="0.65" />
        <text
          x="55"
          y="119"
          textAnchor="middle"
          fill={crimson}
          fontFamily="'Times New Roman', Times, serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.3"
        >
          POSTAGE
        </text>
      </svg>

      {/* Stamp 2: Key & Heart Lock Postage */}
      <svg
        viewBox="0 0 110 138"
        style={{ width: '9.4cqw', height: '11.8cqw' }}
        className="drop-shadow-sm rotate-2"
        aria-hidden="true"
      >
        <path d={buildScallopedStampPath(110, 138, 4, 8, 10)} fill={crimson} />
        <rect x="10" y="10" width="90" height="118" fill={cream} />
        <rect x="13" y="13" width="84" height="112" fill="none" stroke={gold} strokeWidth="0.9" strokeOpacity="0.7" />
        {[24, 40, 55, 70, 86].map((cx) => (
          <path
            key={cx}
            d={`M${cx} 21 C${cx - 3} 17, ${cx - 6.5} 20, ${cx - 3.5} 23.5 C${cx - 1.5} 25.5, ${cx} 27, ${cx} 27 C${cx} 27, ${cx + 1.5} 25.5, ${cx + 3.5} 23.5 C${cx + 6.5} 20, ${cx + 3} 17, ${cx} 21 Z`}
            fill={blush}
          />
        ))}
        {/* Ornate Key Left */}
        <g stroke={crimson} strokeWidth="2.1" fill={rose}>
          <circle cx="32" cy="48" r="7.5" fill="none" />
          <circle cx="32" cy="48" r="2.8" fill={crimson} />
          <line x1="32" y1="55.5" x2="32" y2="91" strokeLinecap="round" />
          <line x1="32" y1="81" x2="40" y2="81" strokeLinecap="round" />
          <line x1="32" y1="89" x2="39" y2="89" strokeLinecap="round" />
        </g>
        {/* Heart Lock Right */}
        <path d="M59 54 V46 C59 39, 77 39, 77 46 V54" fill="none" stroke={crimson} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M68 58 C60 48, 44 53, 49 68 C54 81, 68 90, 68 90 C68 90, 82 81, 87 68 C92 53, 76 48, 68 58 Z" fill={crimson} />
        <circle cx="68" cy="68" r="3" fill={cream} />
        <path d="M66.5 70 L69.5 70 L70.5 77 L65.5 77 Z" fill={cream} />
        <line x1="22" y1="104" x2="88" y2="104" stroke={gold} strokeWidth="0.7" strokeOpacity="0.65" />
        <text
          x="55"
          y="119"
          textAnchor="middle"
          fill={rose}
          fontFamily="'Times New Roman', Times, serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.3"
        >
          02 · 14
        </text>
      </svg>
    </div>
  );
};

export const ValentinePostmarkSeal: React.FC<{
  colors: BrandColors;
  sizeCqw?: number;
}> = ({ colors, sizeCqw = 14 }) => {
  const accent = colors.terracotta || '#B95459';
  return (
    <svg
      viewBox="0 0 220 96"
      fill="none"
      style={{ width: `${sizeCqw * 1.9}cqw`, height: `${sizeCqw * 0.85}cqw` }}
      className="pointer-events-none select-none opacity-55 shrink-0"
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="38" stroke={accent} strokeWidth="1.8" />
      <circle cx="48" cy="48" r="30" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
      <text
        x="48"
        y="43"
        textAnchor="middle"
        fill={accent}
        fontFamily="'Times New Roman', Times, serif"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="1"
      >
        FEB 14
      </text>
      <text
        x="48"
        y="58"
        textAnchor="middle"
        fill={accent}
        fontFamily="'Times New Roman', Times, serif"
        fontSize="9"
        fontWeight="600"
        letterSpacing="1"
      >
        2027 · GV
      </text>
      {[28, 40, 52, 64].map((yPos) => (
        <path
          key={yPos}
          d={`M 92 ${yPos} Q 118 ${yPos - 9}, 144 ${yPos} T 196 ${yPos} T 218 ${yPos}`}
          stroke={accent}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};

export const StripedPostageBackdrop: React.FC<{
  colors: BrandColors;
  showCornerFlowers?: boolean;
}> = ({ colors, showCornerFlowers = true }) => {
  const deepRed = colors.deepAccent || '#861922';
  const midRose = colors.terracotta || '#B54E55';
  const warmRose = '#9E2B34';

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{
        backgroundColor: deepRed,
        backgroundImage: `repeating-linear-gradient(
          90deg,
          ${deepRed} 0cqw,
          ${deepRed} 4.1cqw,
          ${warmRose} 4.1cqw,
          ${warmRose} 7.4cqw,
          ${midRose} 7.4cqw,
          ${midRose} 11.4cqw,
          ${warmRose} 11.4cqw,
          ${warmRose} 14.2cqw
        )`,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(250, 242, 232, 0.1) 0%, rgba(44, 8, 12, 0.34) 100%)',
        }}
      />
      {showCornerFlowers && (
        <>
          <CornerFlowerDoodle stroke="#FAF2E8" sizeCqw={8.5} className="absolute top-[1.2cqw] right-[2.0cqw] opacity-85" />
          <CornerFlowerDoodle stroke="#FAF2E8" sizeCqw={6.0} className="absolute top-[8.2cqw] right-[0.6cqw] opacity-75 rotate-12" />
          <CornerFlowerDoodle stroke="#FAF2E8" sizeCqw={7.0} className="absolute bottom-[5.0cqw] left-[1cqw] opacity-80 -rotate-12" />
          <CornerFlowerDoodle stroke="#FAF2E8" sizeCqw={5.5} className="absolute bottom-[0.6cqw] left-[5.0cqw] opacity-75 rotate-12" />
        </>
      )}
    </div>
  );
};

export const ScallopedPostageParchmentFrame: React.FC<{
  colors: BrandColors;
  children: React.ReactNode;
}> = ({ colors, children }) => {
  const stampPath = React.useMemo(() => buildScallopedStampPath(800, 960, 15, 15, 19), []);
  const gold = colors.metallicAccent || '#B8965A';
  const deep = colors.deepAccent || '#861922';

  return (
    <div className="flex-1 w-full relative overflow-hidden flex flex-col justify-between p-[2.8cqw]">
      <StripedPostageBackdrop colors={colors} showCornerFlowers={true} />

      {/* Couture Scalloped Parchment Stationery Card */}
      <div className="relative z-10 flex-1 min-h-0 w-full flex flex-col">
        <svg
          viewBox="0 0 800 960"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full drop-shadow-xl pointer-events-none"
          aria-hidden="true"
        >
          <path d={stampPath} fill="#FAF2E8" />
          {/* Double letterpress border lines */}
          <rect x="36" y="36" width="728" height="888" fill="none" stroke={gold} strokeWidth="1.6" strokeOpacity="0.58" />
          <rect x="44" y="44" width="712" height="872" fill="none" stroke={deep} strokeWidth="0.7" strokeOpacity="0.22" strokeDasharray="4 4" />
          {/* Corner stationery rosettes */}
          <circle cx="44" cy="44" r="3.5" fill={gold} fillOpacity="0.75" />
          <circle cx="756" cy="44" r="3.5" fill={gold} fillOpacity="0.75" />
          <circle cx="44" cy="916" r="3.5" fill={gold} fillOpacity="0.75" />
          <circle cx="756" cy="916" r="3.5" fill={gold} fillOpacity="0.75" />
        </svg>

        {/* Safe inner content area with disciplined breathing margins */}
        <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-between px-[4.2cqw] py-[3.2cqw] overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

export const ValentineHeartLocketHero: React.FC<{
  colors: BrandColors;
  placement?: PhotoPlacement;
  illustration?: IllustrationPlacement;
  yearText?: string;
  brandTitle?: string;
  handleText?: string;
}> = ({
  colors,
  placement,
  yearText = "'27",
  handleText = '@gvfloral',
}) => {
  const photo = getFloralPhoto(
    placement?.photoId && placement.photoId !== 'custom'
      ? placement.photoId
      : 'roses_crimson_velvet',
    colors
  );
  const imgSrc =
    placement?.photoId === 'custom' && placement.customDataUrl
      ? placement.customDataUrl
      : photo.src;

  const clipId = React.useId().replace(/:/g, '');
  const cream = '#FAF2E8';
  const warmIvory = '#FFFDF9';
  const blush = colors.mutedAccent || '#E7B6BC';
  const crimson = colors.deepAccent || '#861922';
  const rose = colors.terracotta || '#B54E55';
  const gold = colors.metallicAccent || '#C5A267';

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <svg
        viewBox="0 0 560 400"
        className="w-full h-full max-h-full overflow-visible drop-shadow-xl"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`heartLocketPhoto_${clipId}`}>
            <path d="M 372 162 C 344 116, 260 128, 272 204 C 284 272, 370 326, 370 326 C 370 326, 460 272, 472 202 C 484 128, 400 116, 372 162 Z" />
          </clipPath>
          <linearGradient id={`satinRib_${clipId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={warmIvory} />
            <stop offset="52%" stopColor={cream} />
            <stop offset="100%" stopColor="#E6C9C4" />
          </linearGradient>
          <linearGradient id={`goldBevel_${clipId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E9D19E" />
            <stop offset="50%" stopColor={gold} />
            <stop offset="100%" stopColor="#94713B" />
          </linearGradient>
          <radialGradient id={`heartVignette_${clipId}`} cx="50%" cy="46%" r="58%">
            <stop offset="55%" stopColor="rgba(48, 6, 12, 0)" />
            <stop offset="100%" stopColor="rgba(48, 6, 12, 0.34)" />
          </radialGradient>
        </defs>

        {/* Delicate floating gold sparkle stars & botanical sprigs around locket */}
        <g fill="#FAF2E8" opacity="0.72">
          <path d="M 88 118 L 91 126 L 99 129 L 91 132 L 88 140 L 85 132 L 77 129 L 85 126 Z" />
          <path d="M 488 104 L 490 111 L 497 113 L 490 115 L 488 122 L 486 115 L 479 113 L 486 111 Z" />
          <circle cx="496" cy="288" r="2.6" fill={gold} />
          <circle cx="62" cy="235" r="2.6" fill={gold} />
        </g>

        {/* Flowing Couture Satin Ribbon Bow Crown */}
        <g transform="translate(286, 74)" strokeLinecap="round" strokeLinejoin="round">
          {/* Ribbon tails */}
          <path d="M -14 6 C -64 32, -112 58, -152 92" fill="none" stroke="rgba(42,6,10,0.25)" strokeWidth="12" transform="translate(0, 3)" />
          <path d="M -14 6 C -64 32, -112 58, -152 92" fill="none" stroke={`url(#satinRib_${clipId})`} strokeWidth="10" />
          <path d="M -14 6 C -64 32, -112 58, -152 92" fill="none" stroke={crimson} strokeWidth="2.1" />

          <path d="M 12 8 C 56 42, 118 72, 178 44" fill="none" stroke="rgba(42,6,10,0.25)" strokeWidth="11.5" transform="translate(0, 3)" />
          <path d="M 12 8 C 56 42, 118 72, 178 44" fill="none" stroke={`url(#satinRib_${clipId})`} strokeWidth="9.5" />
          <path d="M 12 8 C 56 42, 118 72, 178 44" fill="none" stroke={crimson} strokeWidth="2.1" />

          {/* Left Bow Loop */}
          <path
            d="M -6 0 C -68 -48, -134 -8, -94 40 C -66 68, -20 22, -6 4 Z"
            fill={`url(#satinRib_${clipId})`}
            stroke={crimson}
            strokeWidth="3.0"
          />
          <path d="M -16 3 C -56 -24, -98 -3, -74 26" fill="none" stroke={blush} strokeWidth="2.6" />

          {/* Right Bow Loop */}
          <path
            d="M 8 -2 C 56 -80, 126 -86, 102 -26 C 84 14, 24 8, 8 2 Z"
            fill={`url(#satinRib_${clipId})`}
            stroke={crimson}
            strokeWidth="3.0"
          />
          <path d="M 18 -4 C 52 -54, 92 -56, 78 -20" fill="none" stroke={blush} strokeWidth="2.6" />

          {/* Gold jewel bail ring connecting bow to locket */}
          <ellipse cx="14" cy="44" rx="18" ry="26" transform="rotate(14 14 44)" fill="none" stroke={cream} strokeWidth="7.5" />
          <ellipse cx="14" cy="44" rx="18" ry="26" transform="rotate(14 14 44)" fill="none" stroke={`url(#goldBevel_${clipId})`} strokeWidth="2.6" />

          {/* Center Ribbon Knot */}
          <ellipse cx="2" cy="2" rx="14" ry="11.5" fill={warmIvory} stroke={crimson} strokeWidth="3.0" />
          <ellipse cx="2" cy="2" rx="7" ry="5" fill="none" stroke={gold} strokeWidth="1.2" strokeOpacity="0.65" />
        </g>

        {/* Left Open Locket Heart ('27 Engraved Heirloom Cream & Gold Cameo) */}
        <g transform="rotate(-19 162 276)">
          {/* Soft depth drop shadow */}
          <path
            d="M 162 204 C 128 158, 42 170, 54 246 C 66 316, 162 370, 162 370 C 162 370, 258 316, 270 246 C 282 170, 196 158, 162 204 Z"
            fill="rgba(34, 4, 8, 0.28)"
            transform="translate(4, 7)"
          />
          {/* Outer bevel */}
          <path
            d="M 162 204 C 128 158, 42 170, 54 246 C 66 316, 162 370, 162 370 C 162 370, 258 316, 270 246 C 282 170, 196 158, 162 204 Z"
            fill={warmIvory}
            stroke={`url(#goldBevel_${clipId})`}
            strokeWidth="4.4"
          />
          {/* Inner cream satin recess */}
          <path
            d="M 162 217 C 134 176, 62 186, 72 248 C 82 304, 162 350, 162 350 C 162 350, 242 304, 252 248 C 262 186, 190 176, 162 217 Z"
            fill="#F6E6DC"
            stroke={crimson}
            strokeWidth="2.1"
          />
          {/* Inner dotted filigree */}
          <path
            d="M 162 224 C 138 188, 74 196, 82 249 C 90 298, 162 340, 162 340 C 162 340, 234 298, 242 249 C 250 196, 186 188, 162 224 Z"
            fill="none"
            stroke={gold}
            strokeWidth="1.2"
            strokeDasharray="2.5 3.5"
          />
          <text
            x="162"
            y="286"
            textAnchor="middle"
            fill={crimson}
            fontFamily="'Times New Roman', Times, serif"
            fontSize="74"
            fontWeight="700"
            fontStyle="italic"
          >
            {yearText}
          </text>
          <text
            x="162"
            y="229"
            textAnchor="middle"
            fill={crimson}
            fontFamily="'Times New Roman', Times, serif"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="1.6"
          >
            {handleText.toUpperCase()}
          </text>
          <text
            x="162"
            y="314"
            textAnchor="middle"
            fill={rose}
            fontFamily="'Times New Roman', Times, serif"
            fontSize="9"
            fontWeight="700"
            letterSpacing="2"
          >
            ROOTED IN GRACE
          </text>
        </g>

        {/* Engraved Hinge Clasp */}
        <g transform="rotate(-26 244 266)">
          <rect x="232" y="242" width="24" height="48" rx="11" fill={warmIvory} stroke={`url(#goldBevel_${clipId})`} strokeWidth="3.4" />
          <line x1="236" y1="256" x2="252" y2="256" stroke={crimson} strokeWidth="1.4" strokeOpacity="0.6" />
          <line x1="236" y1="276" x2="252" y2="276" stroke={crimson} strokeWidth="1.4" strokeOpacity="0.6" />
        </g>

        {/* Right Locket Heart — Luminous Real Rose Bouquet Cameo */}
        <g>
          {/* Soft drop shadow */}
          <path
            d="M 372 146 C 336 90, 238 106, 252 200 C 266 284, 370 342, 370 342 C 370 342, 476 284, 490 200 C 504 106, 408 90, 372 146 Z"
            fill="rgba(34, 4, 8, 0.32)"
            transform="translate(5, 7)"
          />
          {/* Ivory & Metallic Gold Bezel */}
          <path
            d="M 372 146 C 336 90, 238 106, 252 200 C 266 284, 370 342, 370 342 C 370 342, 476 284, 490 200 C 504 106, 408 90, 372 146 Z"
            fill={warmIvory}
            stroke={`url(#goldBevel_${clipId})`}
            strokeWidth="4.6"
          />
          {/* Deep crimson mounting rim */}
          <path
            d="M 372 159 C 342 110, 255 123, 268 202 C 280 274, 370 328, 370 328 C 370 328, 464 274, 476 202 C 488 123, 402 110, 372 159 Z"
            fill={crimson}
          />
          {/* Crisp luminous floral photography */}
          {imgSrc && (
            <image
              href={imgSrc}
              x="262"
              y="118"
              width="220"
              height="218"
              preserveAspectRatio="xMidYMid slice"
              clipPath={`url(#heartLocketPhoto_${clipId})`}
            />
          )}
          {/* Subtle edge vignette + pearl inner hairline so rose petals stay vivid */}
          <path
            d="M 372 162 C 344 116, 260 128, 272 204 C 284 272, 370 326, 370 326 C 370 326, 460 272, 472 202 C 484 128, 400 116, 372 162 Z"
            fill={`url(#heartVignette_${clipId})`}
            stroke={cream}
            strokeWidth="2.0"
          />
          <path
            d="M 372 170 C 348 129, 272 140, 282 206 C 292 264, 370 315, 370 315 C 370 315, 452 264, 462 204 C 472 140, 396 129, 372 170 Z"
            fill="none"
            stroke={gold}
            strokeWidth="1.2"
            strokeDasharray="2.5 3.5"
            strokeOpacity="0.85"
          />
        </g>
      </svg>
    </div>
  );
};

/* ============================================================================
 * REFERENCE DESIGN #2: VALENTINE RIBBON HEIRLOOM ("Crimson Ribbon & Wax Seal")
 * Ornate deep crimson velvet mat framing an ivory heirloom letterpress plaque
 * crowned with a satin bow medallion and genuine embossed 02·14 wax seal.
 * ============================================================================ */

export const CrimsonVelvetMatBackdrop: React.FC<{ colors: BrandColors }> = ({ colors }) => {
  const deep = colors.deepAccent || '#73141F';
  const gold = colors.metallicAccent || '#C5A267';

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{
        background: `radial-gradient(circle at 50% 35%, #9B2330 0%, ${deep} 58%, #470A11 100%)`,
      }}
    >
      {/* Subtle tonal damask pinstripe texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, rgba(250,242,232,0.12) 0px, rgba(250,242,232,0.12) 1px, transparent 1px, transparent 18px)`,
        }}
      />
      {/* Perimeter metallic filigree border */}
      <div
        className="absolute inset-[1.5cqw] border pointer-events-none"
        style={{ borderColor: gold, opacity: 0.48 }}
      />
      <CornerFlowerDoodle stroke="#F6D8DC" sizeCqw={7.5} className="absolute top-[1.6cqw] left-[1.6cqw] opacity-40" />
      <CornerFlowerDoodle stroke="#F6D8DC" sizeCqw={7.5} className="absolute bottom-[1.6cqw] right-[1.6cqw] opacity-40 rotate-45" />
    </div>
  );
};

export const CrimsonRibbonStationeryFrame: React.FC<{
  colors: BrandColors;
  children: React.ReactNode;
}> = ({ colors, children }) => {
  const gold = colors.metallicAccent || '#B8965A';
  const deep = colors.deepAccent || '#861922';

  return (
    <div className="flex-1 w-full relative overflow-hidden flex flex-col p-[2.8cqw]">
      <CrimsonVelvetMatBackdrop colors={colors} />
      <div
        className="relative z-10 flex-1 min-h-0 w-full flex flex-col p-[1.1cqw] shadow-2xl"
        style={{
          backgroundColor: '#FCF6EE',
          border: `1.5px solid ${gold}`,
          borderRadius: '0.5cqw',
        }}
      >
        <div
          className="flex-1 min-h-0 w-full border flex flex-col justify-between px-[4.2cqw] py-[3.2cqw] overflow-hidden relative"
          style={{
            borderColor: deep,
            borderWidth: '1px',
            backgroundColor: '#FFFDF9',
          }}
        >
          {/* Corner bracket pips */}
          <div className="absolute top-[1.2cqw] left-[1.2cqw] w-[2.4cqw] h-[2.4cqw] border-t-2 border-l-2 pointer-events-none" style={{ borderColor: gold }} />
          <div className="absolute top-[1.2cqw] right-[1.2cqw] w-[2.4cqw] h-[2.4cqw] border-t-2 border-r-2 pointer-events-none" style={{ borderColor: gold }} />
          <div className="absolute bottom-[1.2cqw] left-[1.2cqw] w-[2.4cqw] h-[2.4cqw] border-b-2 border-l-2 pointer-events-none" style={{ borderColor: gold }} />
          <div className="absolute bottom-[1.2cqw] right-[1.2cqw] w-[2.4cqw] h-[2.4cqw] border-b-2 border-r-2 pointer-events-none" style={{ borderColor: gold }} />
          {children}
        </div>
      </div>
    </div>
  );
};

export const RibbonRosetteHeroFrame: React.FC<{
  colors: BrandColors;
  placement?: PhotoPlacement;
}> = ({ colors, placement }) => {
  const photo = getFloralPhoto(
    placement?.photoId && placement.photoId !== 'custom'
      ? placement.photoId
      : 'roses_crimson_velvet',
    colors
  );
  const imgSrc =
    placement?.photoId === 'custom' && placement.customDataUrl
      ? placement.customDataUrl
      : photo.src;

  const uid = React.useId().replace(/:/g, '');
  const cream = '#FAF2E8';
  const warmIvory = '#FFFDF9';
  const blush = colors.mutedAccent || '#E7B6BC';
  const gold = colors.metallicAccent || '#C5A267';
  const crimson = colors.deepAccent || '#861922';

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 430 405"
        className="w-full h-full max-h-full overflow-visible drop-shadow-xl"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`cameoArch_${uid}`}>
            <path d="M 85 362 L 85 186 A 130 130 0 0 1 345 186 L 345 362 Z" />
          </clipPath>
          <linearGradient id={`archBow_${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={warmIvory} />
            <stop offset="55%" stopColor={cream} />
            <stop offset="100%" stopColor="#E6C9C4" />
          </linearGradient>
        </defs>

        {/* Gold filigree outer beveled arch */}
        <path
          d="M 66 378 L 66 186 A 149 149 0 0 1 364 186 L 364 378 Z"
          fill={warmIvory}
          stroke={gold}
          strokeWidth="3.5"
        />
        <path
          d="M 76 370 L 76 186 A 139 139 0 0 1 354 186 L 354 370 Z"
          fill={crimson}
          stroke={crimson}
          strokeWidth="2"
        />

        {imgSrc && (
          <image
            href={imgSrc}
            x="82"
            y="54"
            width="266"
            height="312"
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#cameoArch_${uid})`}
          />
        )}

        {/* Inner gold hairline + dashed filigree frame inside arch */}
        <path
          d="M 86 360 L 86 186 A 129 129 0 0 1 344 186 L 344 360 Z"
          fill="none"
          stroke={gold}
          strokeWidth="2.2"
          strokeOpacity="0.9"
        />
        <path
          d="M 93 353 L 93 186 A 122 122 0 0 1 337 186 L 337 353 Z"
          fill="none"
          stroke={warmIvory}
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeOpacity="0.65"
        />

        {/* Satin Bow Crown atop the Arch */}
        <g transform="translate(215, 56)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -12 4 C -58 24, -90 54, -116 82" fill="none" stroke={`url(#archBow_${uid})`} strokeWidth="9.5" />
          <path d="M -12 4 C -58 24, -90 54, -116 82" fill="none" stroke={crimson} strokeWidth="2.2" />
          <path d="M 12 4 C 58 24, 90 54, 116 82" fill="none" stroke={`url(#archBow_${uid})`} strokeWidth="9.5" />
          <path d="M 12 4 C 58 24, 90 54, 116 82" fill="none" stroke={crimson} strokeWidth="2.2" />
          <path d="M -4 0 C -60 -44, -112 -6, -74 30 C -46 54, -14 15, -4 3 Z" fill={`url(#archBow_${uid})`} stroke={crimson} strokeWidth="2.8" />
          <path d="M -14 2 C -46 -22, -80 -2, -60 19" fill="none" stroke={blush} strokeWidth="2.6" />
          <path d="M 4 0 C 60 -44, 112 -6, 74 30 C 46 54, 14 15, 4 3 Z" fill={`url(#archBow_${uid})`} stroke={crimson} strokeWidth="2.8" />
          <path d="M 14 2 C 46 -22, 80 -2, 60 19" fill="none" stroke={blush} strokeWidth="2.6" />
          <ellipse cx="0" cy="2" rx="14" ry="11" fill={warmIvory} stroke={crimson} strokeWidth="2.8" />
        </g>

        {/* Crisp Cameo Ribbon Plaque */}
        <rect x="112" y="336" width="206" height="32" rx="2" fill={warmIvory} stroke={gold} strokeWidth="1.8" />
        <text x="215" y="357" textAnchor="middle" fill={crimson} fontFamily="'Times New Roman', Times, serif" fontSize="13.5" fontWeight="700" letterSpacing="2">
          PREORDER · JAN 3–31 ’27
        </text>
      </svg>
    </div>
  );
};

/* ============================================================================
 * REFERENCE DESIGN #3: BLUSH GINGHAM & AIRMAIL STAMPS
 * Soft painterly French gingham tablecloth background + Par Avion airmail edge
 * + perforated scalloped cream note paper & dual stamped botanical postcards.
 * ============================================================================ */

export const GinghamAirmailBackdrop: React.FC<{ colors: BrandColors }> = ({ colors }) => {
  const crimson = colors.deepAccent || '#861922';
  const blushTint = 'rgba(214, 120, 130, 0.22)';
  const blushDeep = 'rgba(158, 43, 52, 0.14)';

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{
        backgroundColor: '#FBF2EE',
        backgroundImage: `
          repeating-linear-gradient(90deg, ${blushTint} 0cqw, ${blushTint} 5.2cqw, transparent 5.2cqw, transparent 10.4cqw),
          repeating-linear-gradient(0deg, ${blushDeep} 0cqw, ${blushDeep} 5.2cqw, transparent 5.2cqw, transparent 10.4cqw)
        `,
      }}
    >
      {/* Classic Par Avion alternating crimson/cream airmail outer trim */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          padding: '1.1cqw',
          background: `repeating-linear-gradient(135deg, ${crimson} 0cqw, ${crimson} 1.8cqw, #FAF2E8 1.8cqw, #FAF2E8 3.2cqw, #C96A72 3.2cqw, #C96A72 5.0cqw, #FAF2E8 5.0cqw, #FAF2E8 6.4cqw)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <CornerFlowerDoodle stroke={crimson} sizeCqw={7} className="absolute top-[1.8cqw] left-[1.8cqw] opacity-25" />
      <CornerFlowerDoodle stroke={crimson} sizeCqw={7} className="absolute bottom-[1.8cqw] right-[1.8cqw] opacity-25 rotate-12" />
    </div>
  );
};

export const GinghamAirmailLetterFrame: React.FC<{
  colors: BrandColors;
  children: React.ReactNode;
}> = ({ colors, children }) => {
  const stampPath = React.useMemo(() => buildScallopedStampPath(800, 960, 14, 18, 22), []);
  const deep = colors.deepAccent || '#861922';
  const gold = colors.metallicAccent || '#B8965A';

  return (
    <div className="flex-1 w-full relative overflow-hidden flex flex-col justify-between p-[2.8cqw]">
      <GinghamAirmailBackdrop colors={colors} />
      <div className="relative z-10 flex-1 min-h-0 w-full flex flex-col">
        <svg
          viewBox="0 0 800 960"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full drop-shadow-lg pointer-events-none"
          aria-hidden="true"
        >
          <path d={stampPath} fill="#FFFBF5" stroke={deep} strokeWidth="1.2" strokeOpacity="0.22" />
          {/* Delicate airmail double ruling inside letter */}
          <rect x="36" y="36" width="728" height="888" fill="none" stroke={deep} strokeWidth="0.9" strokeOpacity="0.28" />
          <rect x="42" y="42" width="716" height="876" fill="none" stroke={gold} strokeWidth="1.1" strokeOpacity="0.45" />
        </svg>
        <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-between px-[4.2cqw] py-[3.2cqw] overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

export const AirmailPostcardHero: React.FC<{
  colors: BrandColors;
  placement?: PhotoPlacement;
  tagline?: string;
}> = ({ colors, placement, tagline = 'Valentine Release · 25 to 100 Stems' }) => {
  const photo = getFloralPhoto(
    placement?.photoId && placement.photoId !== 'custom'
      ? placement.photoId
      : 'roses_blush_pink',
    colors
  );
  const imgSrc =
    placement?.photoId === 'custom' && placement.customDataUrl
      ? placement.customDataUrl
      : photo.src;

  const uid = React.useId().replace(/:/g, '');
  const crimson = colors.deepAccent || '#861922';
  const gold = colors.metallicAccent || '#B8965A';
  const blush = colors.mutedAccent || '#E7B6BC';

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 460 390"
        className="w-full h-full max-h-full overflow-visible drop-shadow-xl"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`stampClip_${uid}`}>
            <rect x="92" y="46" width="276" height="278" rx="3" />
          </clipPath>
        </defs>

        {/* Shadow Note Card Behind Postage Stamp */}
        <g transform="rotate(6 230 198)">
          <rect x="74" y="34" width="308" height="318" rx="4" fill="#FAF2E8" stroke={gold} strokeWidth="1.8" />
          <line x1="94" y1="332" x2="360" y2="332" stroke={crimson} strokeWidth="1" strokeOpacity="0.35" />
        </g>

        {/* Main Tilted Scalloped Postage Stamp Photograph */}
        <g transform="rotate(-3.2 230 195)">
          <path d={buildScallopedStampPath(330, 344, 4, 11, 12)} transform="translate(65, 16)" fill="#FFFDF9" stroke={crimson} strokeWidth="1.6" strokeOpacity="0.48" />
          <rect x="86" y="38" width="288" height="298" fill="#F8ECE8" stroke={gold} strokeWidth="1.5" />
          {imgSrc && (
            <image
              href={imgSrc}
              x="92"
              y="46"
              width="276"
              height="278"
              preserveAspectRatio="xMidYMid slice"
              clipPath={`url(#stampClip_${uid})`}
            />
          )}
          {/* Inner cream caption bar */}
          <rect x="92" y="294" width="276" height="32" fill="rgba(255, 251, 245, 0.96)" />
          <text x="230" y="314" textAnchor="middle" fill={crimson} fontFamily="'Times New Roman', Times, serif" fontSize="12" fontWeight="700" letterSpacing="1.6">
            {tagline.toUpperCase()}
          </text>

          {/* Overlapping heart postage cancellation badge top-right */}
          <g transform="translate(324, 24)">
            <circle cx="33" cy="33" r="30" fill="#FFFBF5" stroke={crimson} strokeWidth="2" strokeDasharray="3 2" />
            <path d="M33 24 C30 19, 22 22, 25 28 C28 33, 33 37, 33 37 C33 37, 38 33, 41 28 C44 22, 36 19, 33 24 Z" fill={crimson} />
            <text x="33" y="53" textAnchor="middle" fill={crimson} fontFamily="'Times New Roman', Times, serif" fontSize="10" fontWeight="700" letterSpacing="1">
              02 · 14
            </text>
          </g>

          {/* Blush wax rivet bottom left */}
          <circle cx="94" cy="336" r="10" fill={blush} stroke={crimson} strokeWidth="1.6" />
        </g>
      </svg>
    </div>
  );
};

