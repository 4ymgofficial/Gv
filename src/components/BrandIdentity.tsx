import React from 'react';
import { BrandAssetsState, BrandColors } from '../types';
import { BRAND_INFO, LOGO_GUIDELINES } from '../brand/brandSystem';
import { Upload } from 'lucide-react';

interface GvMonogramProps {
  colors: BrandColors;
  sizeCqw?: number;
  className?: string;
}

/**
 * Refined complementary GV monogram emblem.
 * Strictly complements the official master PNG logo — NEVER replaces it.
 */
export const GvMonogram: React.FC<GvMonogramProps> = ({
  colors,
  sizeCqw = 5.5,
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `${sizeCqw}cqw`, height: `${sizeCqw}cqw` }}
      className={className}
      aria-label="Grace and Vine GV monogram"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke={colors.metallicAccent}
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <circle
        cx="32"
        cy="32"
        r="25.5"
        stroke={colors.deepAccent}
        strokeWidth="0.6"
        strokeOpacity="0.35"
      />
      {/* Interlocked editorial serif G & V */}
      <text
        x="21"
        y="40"
        textAnchor="middle"
        fill={colors.deepAccent}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="26"
        fontWeight="600"
      >
        G
      </text>
      <text
        x="42"
        y="40"
        textAnchor="middle"
        fill={colors.metallicAccent}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="26"
        fontWeight="600"
      >
        V
      </text>
      {/* Subtle single botanical stem accent */}
      <path
        d="M32 14 C30 18, 34 21, 32 25"
        stroke={colors.metallicAccent}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M32 18 C29 17, 27 15, 28 13 C30 14, 32 16, 32 18 Z"
        fill={colors.deepAccent}
        fillOpacity="0.8"
      />
    </svg>
  );
};

interface BrandHeaderProps {
  brandAssets: BrandAssetsState;
  colors: BrandColors;
  logoHeightCqw?: number;
  variant?: 'light-band' | 'embedded';
  onRequestUploadLogo?: () => void;
}

/**
 * Reusable Top Brand Header rendering the EXACT uploaded master PNG logo.
 * Never redraws, crops, stretches, or generates a fake logo replacement.
 */
export const BrandHeader: React.FC<BrandHeaderProps> = ({
  brandAssets,
  colors,
  logoHeightCqw = LOGO_GUIDELINES.defaultHeightCqw,
  variant = 'light-band',
  onRequestUploadLogo,
}) => {
  const safeHeight = Math.max(
    LOGO_GUIDELINES.minHeightCqw,
    Math.min(LOGO_GUIDELINES.maxHeightCqw, logoHeightCqw)
  );

  if (!brandAssets.masterLogoUrl) {
    return (
      <div
        className="w-full flex flex-col items-center justify-center z-30 shrink-0"
        style={{
          paddingTop: `${LOGO_GUIDELINES.minClearSpaceCqw}cqw`,
          paddingBottom: `${LOGO_GUIDELINES.minClearSpaceCqw}cqw`,
          paddingLeft: '4cqw',
          paddingRight: '4cqw',
        }}
      >
        <button
          type="button"
          onClick={onRequestUploadLogo}
          className="flex items-center gap-[1.5cqw] px-[3cqw] py-[1.6cqw] border border-dashed rounded-md cursor-pointer transition-opacity hover:opacity-85"
          style={{
            borderColor: colors.deepAccent,
            backgroundColor: colors.primarySurface,
            color: colors.deepAccent,
          }}
        >
          <Upload className="w-[3cqw] h-[3cqw]" />
          <span
            className="font-semibold tracking-wide"
            style={{ fontSize: '2.1cqw', fontFamily: '"DM Sans", sans-serif' }}
          >
            Official Master Logo PNG Required — Click to Upload
          </span>
        </button>
      </div>
    );
  }

  return (
    <header
      className="w-full flex items-center justify-center z-30 shrink-0"
      style={{
        paddingTop: `${LOGO_GUIDELINES.minClearSpaceCqw}cqw`,
        paddingBottom: `${LOGO_GUIDELINES.minClearSpaceCqw * 0.75}cqw`,
        paddingLeft: '5cqw',
        paddingRight: '5cqw',
        backgroundColor: variant === 'light-band' ? '#FFFFFFF4' : 'transparent',
        borderBottom:
          variant === 'light-band' ? `1px solid ${colors.borderHairline}` : undefined,
      }}
    >
      <div
        className="flex items-center justify-center rounded-sm"
        style={{
          padding: variant === 'embedded' ? '1.2cqw 2.4cqw' : '0.4cqw 1.6cqw',
          backgroundColor: variant === 'embedded' ? '#FFFFFFF5' : 'transparent',
          boxShadow:
            variant === 'embedded' ? '0 4px 18px rgba(46, 14, 20, 0.12)' : undefined,
        }}
      >
        <img
          src={brandAssets.masterLogoUrl}
          alt={BRAND_INFO.name}
          referrerPolicy="no-referrer"
          style={{
            height: `${safeHeight}cqw`,
            width: 'auto',
            maxWidth: '48cqw',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </div>
    </header>
  );
};

interface BrandFooterProps {
  colors: BrandColors;
  handleText?: string;
  showMonogram?: boolean;
  secondaryNote?: string;
  onDarkSurface?: boolean;
}

/**
 * Consistent Studio Footer with complementary GV monogram & @gvfloral handle.
 */
export const BrandFooter: React.FC<BrandFooterProps> = ({
  colors,
  handleText = BRAND_INFO.handle,
  showMonogram = true,
  secondaryNote = BRAND_INFO.tagline,
  onDarkSurface = false,
}) => {
  const textColor = onDarkSurface ? '#FAF6F0' : colors.deepAccent;
  const mutedColor = onDarkSurface ? 'rgba(250, 246, 240, 0.78)' : colors.inkMuted;
  const dividerColor = onDarkSurface ? 'rgba(250, 246, 240, 0.25)' : colors.borderHairline;

  return (
    <footer
      className="w-full flex items-center justify-between px-[5.5cqw] py-[2cqw] z-30 shrink-0"
      style={{
        borderTop: `1px solid ${dividerColor}`,
      }}
    >
      <div className="flex items-center gap-[1.8cqw]">
        {showMonogram && (
          <GvMonogram
            colors={
              onDarkSurface
                ? { ...colors, deepAccent: '#FAF6F0', metallicAccent: '#E2B4B2' }
                : colors
            }
            sizeCqw={4.4}
          />
        )}
        <span
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: '2.0cqw',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: mutedColor,
          }}
        >
          {secondaryNote}
        </span>
      </div>

      <span
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '2.9cqw',
          fontWeight: 600,
          letterSpacing: '0.04em',
          color: textColor,
        }}
      >
        {handleText || '@gvfloral'}
      </span>
    </footer>
  );
};
