import React, { useMemo, useRef } from 'react';
import {
  BrandAssetsState,
  BrandColors,
  CanvasMediaLayer,
  CarouselData,
  FloralIllustrationId,
  NumberingStyleId,
  PricingStyleId,
  SlideAspectRatio,
  StylePreferences,
} from '../types';
import { resolveFontCss } from '../brand/brandSystem';
import { FloralIllustrationGraphic } from '../data/floralIllustrations';
import { getFloralPhoto } from '../data/floralPhotos';
import { BrandFooter, BrandHeader } from './BrandIdentity';
import { resolveSlideLogoUrl } from '../brand/brandSystem';
import { CoverCompositionRenderer, FloralMediaFrame, LargeArtworkImg } from './CoverCompositions';
import { getLargeFloralArtwork } from '../data/floralArtwork';
import { TEXTURE_PRESETS } from '../data/textures';
import { generateTextureTileDataUrl, isCoverSpreadTexture } from '../utils/textureEngine';
import { SocialPlatformIcon } from './SocialIcons';
import { PaymentMethodBadge } from './PaymentLogos';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

interface SlideRendererProps {
  slideId: number;
  data: CarouselData;
  preferences: StylePreferences;
  colors: BrandColors;
  brandAssets: BrandAssetsState;
  aspectRatio: SlideAspectRatio;
  className?: string;
  isHighRes?: boolean;
  selectedLayerId?: string | null;
  onSelectLayer?: (layerId: string) => void;
  onMoveLayer?: (layerId: string, x: number, y: number) => void;
  onRequestUploadLogo?: () => void;
}

const COLOR_SWATCH_HEX: Record<string, string> = {
  Red: '#8E1B24',
  Pink: '#D47B8B',
  'Light Pink': '#F0C7CF',
  Yellow: '#E8C56E',
  White: '#FBF8F1',
  Blue: '#24478F',
};

const DARK_COVER_ARCHETYPES = new Set([
  'editorial_cover',
  'cinematic_romance',
  'floating_petals',
  'red_obsession',
  'full_bleed_romance',
]);

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slideId,
  data,
  preferences,
  colors,
  brandAssets,
  aspectRatio,
  className = '',
  isHighRes = false,
  selectedLayerId,
  onSelectLayer,
  onMoveLayer,
  onRequestUploadLogo,
}) => {
  const stageBodyRef = useRef<HTMLDivElement>(null);
  const serif = resolveFontCss(preferences.serifFont || 'cormorant');
  const sans = resolveFontCss(preferences.sansFont || 'dmsans');

  const getScriptFont = (): string => {
    switch (preferences.scriptFont) {
      case 'allura':
        return '"Allura", cursive';
      case 'pinyon':
        return '"Pinyon Script", cursive';
      case 'alexbrush':
        return '"Alex Brush", cursive';
      case 'sacramento':
        return '"Sacramento", cursive';
      default:
        return '"Great Vibes", cursive';
    }
  };

  const script = getScriptFont();
  const headingWeight = preferences.headingWeight || 600;
  const bodyWeight = preferences.bodyWeight || 400;
  const pricingStyle: PricingStyleId = preferences.pricingStyle || 'editorial_card';
  const numberingStyle: NumberingStyleId = preferences.numberingStyle || 'solid_badge';
  const headingStyle: React.CSSProperties = {
    fontFamily: serif,
    fontWeight: headingWeight,
    fontStyle: preferences.headingItalic ? 'italic' : 'normal',
    textTransform: preferences.headingUppercase ? 'uppercase' : 'none',
    letterSpacing: `${preferences.letterSpacingEm ?? 0.01}em`,
    lineHeight: Math.max(1.04, preferences.lineHeight ?? 1.04),
  };

  const isStory = aspectRatio === '9:16';
  const isSquare = aspectRatio === '1:1';
  const scaleMod = isSquare ? 0.88 : isStory ? 1.04 : 1.0;

  const fsHeading = `${6.0 * scaleMod}cqw`;
  const fsBody = `${2.45 * scaleMod}cqw`;
  const fsCaption = `${2.05 * scaleMod}cqw`;

  const renderNumberBadge = (idx: number, compact = false) => {
    const padded = `0${idx + 1}`;
    const roman = ROMAN_NUMERALS[idx] || String(idx + 1);
    const sz = compact ? `${4.2 * scaleMod}cqw` : `${4.8 * scaleMod}cqw`;

    if (numberingStyle === 'solid_badge') {
      return (
        <span
          className="shrink-0 flex items-center justify-center rounded-sm"
          style={{
            width: sz,
            height: sz,
            backgroundColor: colors.deepAccent,
            color: '#FAF6F0',
            fontFamily: sans,
            fontSize: compact ? `${2.15 * scaleMod}cqw` : `${2.45 * scaleMod}cqw`,
            fontWeight: 800,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {padded}
        </span>
      );
    }

    if (numberingStyle === 'circled_seal') {
      return (
        <span
          className="shrink-0 rounded-full flex items-center justify-center border-2"
          style={{
            width: sz,
            height: sz,
            backgroundColor: colors.primarySurface,
            borderColor: colors.deepAccent,
            boxShadow: `inset 0 0 0 1px ${colors.metallicAccent}`,
            color: colors.deepAccent,
            fontFamily: serif,
            fontSize: compact ? `${2.55 * scaleMod}cqw` : `${2.9 * scaleMod}cqw`,
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {idx + 1}
        </span>
      );
    }

    if (numberingStyle === 'roman_numeral') {
      return (
        <span
          className="shrink-0 flex items-center justify-center border rounded-xs px-[0.9cqw]"
          style={{
            minWidth: sz,
            height: sz,
            backgroundColor: colors.primarySurface,
            borderColor: colors.metallicAccent,
            color: colors.deepAccent,
            fontFamily: serif,
            fontSize: compact ? `${2.35 * scaleMod}cqw` : `${2.65 * scaleMod}cqw`,
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          {roman}
        </span>
      );
    }

    if (numberingStyle === 'minimal_mono') {
      return (
        <span
          className="shrink-0 px-[1cqw] py-[0.45cqw] rounded-xs border"
          style={{
            backgroundColor: colors.terracotta,
            borderColor: colors.deepAccent,
            color: '#FDF8F0',
            fontFamily: sans,
            fontSize: compact ? `${1.65 * scaleMod}cqw` : `${1.85 * scaleMod}cqw`,
            fontWeight: 800,
            letterSpacing: '0.1em',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          NO.{padded}
        </span>
      );
    }

    // editorial_serif (high contrast burgundy & gold accent)
    return (
      <span
        className="shrink-0 border-b-2 pb-[0.2cqw]"
        style={{
          fontFamily: serif,
          fontSize: compact ? `${3.1 * scaleMod}cqw` : `${3.5 * scaleMod}cqw`,
          fontWeight: Math.max(700, headingWeight),
          color: colors.deepAccent,
          borderColor: colors.terracotta,
          fontVariantNumeric: 'tabular-nums',
          lineHeight: 1.0,
          minWidth: '4.1cqw',
        }}
      >
        {padded}
      </span>
    );
  };

  const currentPlacement = preferences.slidePhotos?.[slideId];
  const currentIllustration = preferences.slideIllustrations?.[slideId];
  const scrimAlpha = Math.max(0.25, Math.min(0.85, (preferences.scrimIntensity || 48) / 100));

  const getFooterHandle = () => {
    switch (slideId) {
      case 1:
        return data.slide1.footer;
      case 2:
        return data.slide2.footer;
      case 3:
        return data.slide3.footer;
      case 4:
        return data.slide4.footer;
      case 5:
        return data.slide5.footer;
      case 6:
        return data.slide6.footer;
      case 7:
        return data.slide7.footer;
      default:
        return '@gvfloral';
    }
  };

  // SLIDE 1 — Delegates to all 20 Cover Studio Compositions
  const renderSlide1 = () => (
    <CoverCompositionRenderer
      s1={data.slide1}
      preferences={preferences}
      colors={colors}
      headingFont={serif}
      bodyFont={sans}
      scriptFont={script}
      scaleMod={scaleMod}
      scrimAlpha={scrimAlpha}
      placement={currentPlacement}
      illustration={currentIllustration}
    />
  );

  // SLIDE 2 — Rose Collection / Menu OR Studio Ordering Steps
  const renderSlide2 = () => {
    const s2 = data.slide2;
    const hasRoseMenu = s2.roseTiers && s2.roseTiers.length > 0;

    if (hasRoseMenu) {
      const tiers = s2.roseTiers!;
      const roseColors = s2.roseColors || ['Red', 'Pink', 'Light Pink', 'Yellow', 'White', 'Blue'];

      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[5cqw] py-[2.5cqw] gap-[2cqw] overflow-hidden">
          <div className="grid grid-cols-12 gap-[2.5cqw] items-center shrink-0">
            <div className="col-span-8 flex flex-col gap-[0.9cqw]">
              <span
                style={{
                  fontFamily: sans,
                  fontSize: fsCaption,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: colors.inkMuted,
                  fontWeight: 600,
                  lineHeight: 1.25,
                }}
              >
                {s2.subtitle || 'Custom Rose Collection'}
              </span>
              <h2
                className="text-balance"
                style={{
                  ...headingStyle,
                  fontSize: fsHeading,
                  color: colors.deepAccent,
                }}
              >
                {s2.headline}
              </h2>
            </div>
            <div className="col-span-4 h-[12cqw]">
              <FloralMediaFrame
                placement={currentPlacement}
                illustration={currentIllustration}
                fallbackPhotoId="roses_ivory_yellow"
                colors={colors}
                roundedClass="rounded-sm"
                borderColor={colors.borderHairline}
              />
            </div>
          </div>

          {/* Switchable High-Contrast Rose Pricing Layouts (8 Tiers: 25 to 200 Roses) */}
          {pricingStyle === 'ledger_rows' ? (
            <div
              className={`grid ${
                tiers.length > 4 ? 'grid-cols-2 gap-x-[2.6cqw] gap-y-[0.9cqw]' : 'grid-cols-1 gap-y-[1.2cqw]'
              } flex-1 min-h-0 content-center px-[2.4cqw] py-[1.6cqw] border rounded-sm`}
              style={{
                backgroundColor: colors.secondarySurface,
                borderColor: colors.borderHairline,
              }}
            >
              {tiers.map((tier, idx) => {
                const hasPrice = Boolean(tier.price && tier.price.trim().length > 0);
                const isTwoCol = tiers.length > 4;
                const showDivider = isTwoCol ? idx < tiers.length - 2 : idx < tiers.length - 1;
                return (
                  <div
                    key={tier.id}
                    className="flex items-center justify-between gap-[1.1cqw] py-[0.85cqw]"
                    style={{
                      borderBottomWidth: showDivider ? '1px' : '0px',
                      borderBottomStyle: 'solid',
                      borderBottomColor: colors.borderHairline,
                    }}
                  >
                    <div className="flex items-center gap-[1.1cqw] min-w-0">
                      {renderNumberBadge(idx, true)}
                      <div className="min-w-0">
                        <span
                          className="block leading-tight"
                          style={{
                            fontFamily: serif,
                            fontSize: isTwoCol ? `${2.55 * scaleMod}cqw` : `${2.9 * scaleMod}cqw`,
                            fontWeight: Math.max(600, headingWeight),
                            color: colors.deepAccent,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {tier.stemCount}
                        </span>
                        <span
                          className="block truncate"
                          style={{
                            fontFamily: sans,
                            fontSize: isTwoCol ? `${1.45 * scaleMod}cqw` : `${1.65 * scaleMod}cqw`,
                            color: colors.inkMuted,
                          }}
                        >
                          {tier.colorRule}
                        </span>
                      </div>
                    </div>
                    <span
                      className="shrink-0 px-[1.2cqw] py-[0.4cqw] rounded-xs border"
                      style={{
                        backgroundColor: hasPrice ? colors.deepAccent : colors.primarySurface,
                        color: hasPrice ? '#FAF6F0' : colors.deepAccent,
                        borderColor: hasPrice ? colors.deepAccent : colors.borderHairline,
                        fontFamily: sans,
                        fontSize: isTwoCol ? `${2.2 * scaleMod}cqw` : `${2.5 * scaleMod}cqw`,
                        fontWeight: 800,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {hasPrice ? tier.price : 'Set $'}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-[1.7cqw] flex-1 min-h-0 content-center">
              {tiers.map((tier, idx) => {
                const hasPrice = Boolean(tier.price && tier.price.trim().length > 0);
                const isDarkTile = pricingStyle === 'dark_luxury_tiles';
                const isBadgeGrid = pricingStyle === 'badge_grid';

                if (isDarkTile) {
                  return (
                    <div
                      key={tier.id}
                      className="flex flex-col justify-between px-[2.4cqw] py-[1.8cqw] border rounded-sm"
                      style={{
                        backgroundColor: colors.deepAccent,
                        borderColor: colors.metallicAccent,
                      }}
                    >
                      <div className="flex items-center justify-between gap-[1cqw]">
                        <span
                          style={{
                            fontFamily: serif,
                            fontSize: `${3.25 * scaleMod}cqw`,
                            fontWeight: Math.max(600, headingWeight),
                            color: '#FDF8F0',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {tier.stemCount}
                        </span>
                        <span
                          className="shrink-0 px-[1.2cqw] py-[0.35cqw] rounded-xs"
                          style={{
                            backgroundColor: '#FAF6F0',
                            color: colors.deepAccent,
                            fontFamily: sans,
                            fontSize: `${2.5 * scaleMod}cqw`,
                            fontWeight: 800,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {hasPrice ? tier.price : 'Set $'}
                        </span>
                      </div>
                      <span
                        className="truncate mt-[0.5cqw]"
                        style={{
                          fontFamily: sans,
                          fontWeight: 500,
                          fontSize: `${1.8 * scaleMod}cqw`,
                          color: '#F1C3AF',
                        }}
                      >
                        {tier.colorRule}
                      </span>
                    </div>
                  );
                }

                if (isBadgeGrid) {
                  return (
                    <div
                      key={tier.id}
                      className="border rounded-sm overflow-hidden flex flex-col justify-between"
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderColor: colors.deepAccent,
                      }}
                    >
                      <div
                        className="flex items-center justify-between px-[2cqw] py-[1cqw]"
                        style={{ backgroundColor: colors.deepAccent }}
                      >
                        <span
                          style={{
                            fontFamily: sans,
                            fontSize: `${1.8 * scaleMod}cqw`,
                            fontWeight: 700,
                            letterSpacing: '0.08em',
                            color: '#F1C3AF',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          0{idx + 1} · {tier.stemCount.toUpperCase()}
                        </span>
                        <span
                          style={{
                            fontFamily: sans,
                            fontSize: `${2.55 * scaleMod}cqw`,
                            fontWeight: 800,
                            color: '#FDF8F0',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {hasPrice ? tier.price : 'Set $'}
                        </span>
                      </div>
                      <div className="px-[2cqw] py-[1.2cqw]">
                        <span
                          className="truncate block"
                          style={{
                            fontFamily: sans,
                            fontWeight: 500,
                            fontSize: `${1.85 * scaleMod}cqw`,
                            color: colors.inkPrimary,
                          }}
                        >
                          {tier.colorRule}
                        </span>
                      </div>
                    </div>
                  );
                }

                // Default: editorial_card with ultra-visible price box
                return (
                  <div
                    key={tier.id}
                    className="flex flex-col justify-between px-[2.4cqw] py-[1.7cqw] border rounded-sm"
                    style={{
                      backgroundColor: colors.secondarySurface,
                      borderColor: colors.borderHairline,
                    }}
                  >
                    <div className="flex items-center justify-between gap-[1cqw]">
                      <span
                        style={{
                          fontFamily: serif,
                          fontSize: `${3.3 * scaleMod}cqw`,
                          fontWeight: Math.max(600, headingWeight),
                          color: colors.deepAccent,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {tier.stemCount}
                      </span>
                      <span
                        className="shrink-0 px-[1.3cqw] py-[0.35cqw] rounded-xs border"
                        style={{
                          backgroundColor: colors.primarySurface,
                          borderColor: colors.deepAccent,
                          fontFamily: sans,
                          fontSize: `${2.6 * scaleMod}cqw`,
                          fontWeight: 800,
                          color: colors.deepAccent,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {hasPrice ? tier.price : 'Set $'}
                      </span>
                    </div>
                    <span
                      className="truncate"
                      style={{
                        fontFamily: sans,
                        fontWeight: Math.max(500, bodyWeight),
                        fontSize: `${1.85 * scaleMod}cqw`,
                        color: colors.inkPrimary,
                        marginTop: '0.45cqw',
                      }}
                    >
                      {tier.colorRule}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Colour Choices Section (Exact 6 Colours, No Invented Rules) */}
          <div
            className="px-[2.6cqw] py-[1.8cqw] border rounded-sm flex flex-col gap-[1cqw]"
            style={{
              backgroundColor: colors.primarySurface,
              borderColor: colors.metallicAccent,
            }}
          >
            <div className="flex items-center justify-between flex-wrap gap-[1cqw]">
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.95 * scaleMod}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: colors.deepAccent,
                }}
              >
                Available Rose Colours
              </span>
              <div className="flex items-center gap-[1.8cqw] flex-wrap">
                {roseColors.map((colorName) => (
                  <div key={colorName} className="flex items-center gap-[0.6cqw]">
                    <span
                      className="w-[1.8cqw] h-[1.8cqw] rounded-full border shrink-0"
                      style={{
                        backgroundColor: COLOR_SWATCH_HEX[colorName] || '#E2B4B2',
                        borderColor: colors.borderHairline,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: sans,
                        fontSize: `${2.0 * scaleMod}cqw`,
                        fontWeight: 500,
                        color: colors.inkPrimary,
                      }}
                    >
                      {colorName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {s2.colorNote && (
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: bodyWeight,
                  fontSize: `${1.85 * scaleMod}cqw`,
                  color: colors.inkMuted,
                  lineHeight: 1.35,
                }}
              >
                {s2.colorNote}
              </p>
            )}
          </div>
        </div>
      );
    }

    // General Category Slide 2: Clean Editorial Split with Numbered Steps
    return (
      <div className="flex-1 w-full grid grid-cols-12 gap-[3cqw] px-[5cqw] py-[3cqw] overflow-hidden items-stretch">
        <div className="col-span-5 h-full min-h-0">
          <FloralMediaFrame
            placement={currentPlacement}
            illustration={currentIllustration}
            fallbackPhotoId="roses_ivory_yellow"
            colors={colors}
            roundedClass="rounded-sm"
            borderColor={colors.borderHairline}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-[2cqw]">
          <div>
            <span
              style={{
                fontFamily: sans,
                fontSize: fsCaption,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: colors.inkMuted,
                fontWeight: 600,
              }}
            >
              Studio Process
            </span>
            <h2
              className="text-balance mt-[0.4cqw]"
              style={{
                ...headingStyle,
                fontSize: fsHeading,
                color: colors.deepAccent,
              }}
            >
              {s2.headline}
            </h2>
          </div>

          <div className="flex flex-col gap-[1.8cqw]">
            {s2.steps.map((step, idx) => (
              <div
                key={step.id}
                className="flex items-center gap-[1.8cqw] pb-[1.4cqw]"
                style={{
                  borderBottomWidth: idx < s2.steps.length - 1 ? '1px' : '0px',
                  borderBottomStyle: 'solid',
                  borderBottomColor: colors.borderHairline,
                }}
              >
                {renderNumberBadge(idx, true)}
                <p
                  style={{
                    fontFamily: sans,
                    fontWeight: Math.max(500, bodyWeight),
                    fontSize: fsBody,
                    lineHeight: 1.45,
                    color: colors.inkPrimary,
                  }}
                >
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // SLIDE 3 — Personalization & Add-Ons
  const renderSlide3 = () => {
    const s3 = data.slide3;
    const isValentines = Boolean(data.isValentinesCampaign);

    if (isValentines || (s3.addOns && s3.addOns.length > 0 && s3.specialNote)) {
      const addOns = s3.addOns || [
        { id: 'ribbon', name: 'Personalized ribbon', price: '$10' },
        { id: 'babys_breath', name: "Baby's breath letters or numbers", price: '$15 each' },
      ];

      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[5.5cqw] py-[2.8cqw] gap-[2.2cqw] overflow-hidden">
          <div className="text-center flex flex-col items-center gap-[0.6cqw]">
            <span
              style={{
                fontFamily: sans,
                fontSize: fsCaption,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: colors.inkMuted,
                fontWeight: 600,
              }}
            >
              {s3.subtitle || 'Signature Studio Finishing'}
            </span>
            <h2
              className="text-balance"
              style={{
                ...headingStyle,
                fontSize: fsHeading,
                color: colors.deepAccent,
              }}
            >
              {s3.headline}
            </h2>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[3.2cqw] items-stretch">
            <div className="col-span-6 h-full min-h-0">
              <FloralMediaFrame
                placement={currentPlacement}
                illustration={currentIllustration}
                fallbackPhotoId="ribbon_babys_breath"
                colors={colors}
                roundedClass="rounded-sm"
                borderColor={colors.borderHairline}
              />
            </div>

            <div className="col-span-6 flex flex-col justify-center gap-[2.2cqw]">
              <div className="flex flex-col gap-[1.8cqw]">
                {addOns.map((addon, idx) => {
                  const isDarkTile = pricingStyle === 'dark_luxury_tiles';
                  return (
                    <div
                      key={addon.id}
                      className="p-[2.6cqw] border rounded-sm flex flex-col gap-[0.8cqw]"
                      style={{
                        backgroundColor: isDarkTile ? colors.deepAccent : colors.secondarySurface,
                        borderColor: isDarkTile ? colors.metallicAccent : colors.borderHairline,
                      }}
                    >
                      <div className="flex items-center justify-between gap-[1.5cqw]">
                        <div className="flex items-center gap-[1.2cqw] min-w-0">
                          {pricingStyle === 'ledger_rows' && renderNumberBadge(idx, true)}
                          <h3
                            style={{
                              fontFamily: serif,
                              fontSize: `${3.2 * scaleMod}cqw`,
                              fontWeight: Math.max(600, headingWeight),
                              color: isDarkTile ? '#FDF8F0' : colors.deepAccent,
                              lineHeight: 1.15,
                            }}
                          >
                            {addon.name}
                          </h3>
                        </div>
                        <span
                          className="shrink-0 px-[1.4cqw] py-[0.45cqw] rounded-xs border"
                          style={{
                            backgroundColor: isDarkTile ? '#FAF6F0' : colors.deepAccent,
                            borderColor: isDarkTile ? colors.metallicAccent : colors.deepAccent,
                            fontFamily: sans,
                            fontSize: `${2.6 * scaleMod}cqw`,
                            fontWeight: 800,
                            color: isDarkTile ? colors.deepAccent : '#FAF6F0',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {addon.price}
                        </span>
                      </div>
                      {addon.detail && (
                        <p
                          style={{
                            fontFamily: sans,
                            fontWeight: Math.max(500, bodyWeight),
                            fontSize: `${2.0 * scaleMod}cqw`,
                            color: isDarkTile ? '#F1C3AF' : colors.inkPrimary,
                            lineHeight: 1.4,
                          }}
                        >
                          {addon.detail}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {s3.specialNote && (
                <div
                  className="p-[2.8cqw] border rounded-sm flex flex-col gap-[0.8cqw]"
                  style={{
                    backgroundColor: colors.deepAccent,
                    borderColor: colors.metallicAccent,
                    color: '#FDF8F0',
                  }}
                >
                  <span
                    style={{
                      fontFamily: sans,
                      fontSize: `${1.85 * scaleMod}cqw`,
                      fontWeight: 700,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#F1C3AF',
                    }}
                  >
                    Valentine&apos;s Special
                  </span>
                  <p
                    style={{
                      fontFamily: serif,
                      fontSize: `${2.95 * scaleMod}cqw`,
                      lineHeight: 1.3,
                      fontWeight: 500,
                      color: '#FDF8F0',
                    }}
                  >
                    {s3.specialNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 w-full flex flex-col justify-between px-[5.5cqw] py-[2.8cqw] gap-[2cqw] overflow-hidden">
        <div className="flex items-center justify-between gap-[3cqw]">
          <h2
            style={{
              ...headingStyle,
              fontSize: fsHeading,
              color: colors.deepAccent,
            }}
          >
            {s3.headline}
          </h2>
          <div className="w-[26cqw] h-[11cqw] shrink-0">
            <FloralMediaFrame
              placement={currentPlacement}
              illustration={currentIllustration}
              fallbackPhotoId="ribbon_babys_breath"
              colors={colors}
              borderColor={colors.borderHairline}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[3cqw] flex-1 min-h-0">
          {[
            { title: s3.leftTitle, items: s3.leftItems },
            { title: s3.rightTitle, items: s3.rightItems },
          ].map((col, cIdx) => (
            <div
              key={cIdx}
              className="p-[3.2cqw] border rounded-sm flex flex-col justify-center gap-[1.8cqw]"
              style={{
                backgroundColor: colors.secondarySurface,
                borderColor: colors.borderHairline,
              }}
            >
              <h3
                className="pb-[1cqw] border-b"
                style={{
                  fontFamily: serif,
                  fontSize: `${3.3 * scaleMod}cqw`,
                  fontWeight: headingWeight,
                  color: colors.deepAccent,
                  borderColor: colors.borderHairline,
                }}
              >
                {col.title}
              </h3>
              <ul className="flex flex-col gap-[1.4cqw]">
                {col.items.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      fontFamily: sans,
                      fontWeight: bodyWeight,
                      fontSize: fsBody,
                      lineHeight: 1.45,
                      color: colors.inkPrimary,
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // SLIDE 4 — Preorder Policies
  const renderSlide4 = () => {
    const s4 = data.slide4;
    return (
      <div className="flex-1 w-full grid grid-cols-12 gap-[3.5cqw] px-[5.5cqw] py-[2.8cqw] overflow-hidden items-stretch">
        <div className="col-span-7 flex flex-col justify-center gap-[2cqw]">
          <div>
            <span
              style={{
                fontFamily: sans,
                fontSize: fsCaption,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: colors.inkMuted,
                fontWeight: 600,
              }}
            >
              {s4.subtitle || 'Studio Guidelines'}
            </span>
            <h2
              className="mt-[0.4cqw]"
              style={{
                ...headingStyle,
                fontSize: fsHeading,
                color: colors.deepAccent,
              }}
            >
              {s4.headline}
            </h2>
          </div>

          <div className="flex flex-col gap-[1.5cqw]">
            {s4.items.map((policy, idx) => (
              <div
                key={idx}
                className="flex items-center gap-[2cqw] px-[2.4cqw] py-[1.8cqw] border rounded-sm"
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: colors.borderHairline,
                }}
              >
                {renderNumberBadge(idx, true)}
                <p
                  style={{
                    fontFamily: sans,
                    fontSize: fsBody,
                    fontWeight: Math.max(500, bodyWeight),
                    lineHeight: 1.4,
                    color: colors.inkPrimary,
                  }}
                >
                  {policy}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 h-full min-h-0">
          <FloralMediaFrame
            placement={currentPlacement}
            illustration={currentIllustration}
            fallbackPhotoId="tulips_lilies"
            colors={colors}
            roundedClass="rounded-sm"
            borderColor={colors.borderHairline}
          />
        </div>
      </div>
    );
  };

  // SLIDE 5 — How to Order
  const renderSlide5 = () => {
    const s5 = data.slide5;
    const isValentines = Boolean(data.isValentinesCampaign);
    const payments = s5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay'];

    if (isValentines || !s5.cards || s5.cards.length === 0) {
      const stepsToShow =
        s5.items && s5.items.length > 0
          ? s5.items
          : [
              'Complete the order form using the provided link.',
              'An invoice will be sent within 24 hours.',
              'A 50% nonrefundable deposit is required to confirm every order.',
            ];

      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[5.5cqw] py-[2.5cqw] gap-[2cqw] overflow-hidden">
          <div className="grid grid-cols-12 gap-[2.8cqw] items-center">
            <div className="col-span-7 flex flex-col gap-[0.6cqw]">
              <span
                style={{
                  fontFamily: sans,
                  fontSize: fsCaption,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: colors.inkMuted,
                  fontWeight: 600,
                }}
              >
                {s5.subtitle || 'Reservation Instructions'}
              </span>
              <h2
                style={{
                  ...headingStyle,
                  fontSize: fsHeading,
                  color: colors.deepAccent,
                }}
              >
                {s5.headline}
              </h2>
            </div>
            <div className="col-span-5 h-[13cqw]">
              <FloralMediaFrame
                placement={currentPlacement}
                illustration={currentIllustration}
                fallbackPhotoId="roses_blue_white"
                colors={colors}
                roundedClass="rounded-sm"
                borderColor={colors.borderHairline}
              />
            </div>
          </div>

          <div className="flex flex-col gap-[1.5cqw] my-auto">
            {stepsToShow.slice(0, 3).map((stepText, idx) => (
              <div
                key={idx}
                className="flex items-center gap-[2.2cqw] px-[2.8cqw] py-[2.0cqw] border rounded-sm"
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: colors.borderHairline,
                }}
              >
                {renderNumberBadge(idx, false)}
                <p
                  style={{
                    fontFamily: sans,
                    fontSize: `${2.5 * scaleMod}cqw`,
                    fontWeight: Math.max(500, bodyWeight),
                    lineHeight: 1.4,
                    color: colors.inkPrimary,
                  }}
                >
                  {stepText}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2cqw]">
            <div
              className="col-span-7 p-[2.0cqw] border rounded-sm flex flex-col justify-center gap-[0.9cqw]"
              style={{
                backgroundColor: colors.primarySurface,
                borderColor: colors.borderHairline,
              }}
            >
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.75 * scaleMod}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: colors.inkMuted,
                }}
              >
                Accepted Payment Methods
              </span>
              <div className="flex items-center gap-[0.9cqw] flex-wrap">
                {payments.map((method) => (
                  <PaymentMethodBadge
                    key={method}
                    method={method}
                    colors={colors}
                    sansFont={sans}
                    scaleMod={scaleMod}
                  />
                ))}
              </div>
            </div>

            <div
              className="col-span-5 p-[2.0cqw] border rounded-sm flex flex-col justify-center gap-[0.6cqw]"
              style={{
                backgroundColor: colors.deepAccent,
                borderColor: colors.metallicAccent,
              }}
            >
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.75 * scaleMod}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#F1C3AF',
                }}
              >
                {s5.orderFormLabel || 'Order Form Link'}
              </span>
              <p
                className="truncate"
                style={{
                  fontFamily: sans,
                  fontSize: `${2.05 * scaleMod}cqw`,
                  fontWeight: 500,
                  fontStyle: data.orderFormUrl ? 'normal' : 'italic',
                  color: '#FDF8F0',
                }}
              >
                {data.orderFormUrl ? data.orderFormUrl : 'Enter your order form link in editor'}
              </p>
            </div>
          </div>
        </div>
      );
    }

    const cards = s5.cards || [];
    return (
      <div className="flex-1 w-full flex flex-col justify-between px-[5.5cqw] py-[2.8cqw] gap-[2cqw] overflow-hidden">
        <div className="flex items-center justify-between gap-[2cqw]">
          <h2
            style={{
              ...headingStyle,
              fontSize: fsHeading,
              color: colors.deepAccent,
            }}
          >
            {s5.headline}
          </h2>
          <div className="w-[24cqw] h-[10cqw] shrink-0">
            <FloralMediaFrame
              placement={currentPlacement}
              illustration={currentIllustration}
              fallbackPhotoId="roses_blue_white"
              colors={colors}
              borderColor={colors.borderHairline}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-[2.4cqw] flex-1 min-h-0 content-center">
          {cards.slice(0, 4).map((card, idx) => (
            <div
              key={idx}
              className="p-[2.6cqw] border rounded-sm flex flex-col gap-[0.8cqw]"
              style={{
                backgroundColor: colors.secondarySurface,
                borderColor: colors.borderHairline,
              }}
            >
              <div className="flex items-center gap-[1.1cqw]">
                {renderNumberBadge(idx, true)}
                <h3
                  style={{
                    fontFamily: serif,
                    fontSize: `${3.0 * scaleMod}cqw`,
                    fontWeight: headingWeight,
                    color: colors.deepAccent,
                  }}
                >
                  {card.title}
                </h3>
              </div>
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: bodyWeight,
                  fontSize: `${2.15 * scaleMod}cqw`,
                  lineHeight: 1.45,
                  color: colors.inkPrimary,
                }}
              >
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // SLIDE 6 — Final Call to Order
  const renderSlide6 = () => {
    const s6 = data.slide6;
    return (
      <div className="flex-1 w-full relative overflow-hidden flex flex-col justify-between p-[5cqw]">
        <div className="absolute inset-0">
          <FloralMediaFrame
            placement={currentPlacement}
            illustration={currentIllustration}
            fallbackPhotoId="grand_hundred_bouquet"
            colors={colors}
            roundedClass="rounded-none"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, rgba(46, 14, 20, ${Math.min(
                0.92,
                scrimAlpha + 0.36
              )}) 0%, rgba(46, 14, 20, ${Math.max(0.35, scrimAlpha)}) 60%, rgba(46, 14, 20, 0.25) 100%)`,
            }}
          />
        </div>

        <div className="relative z-10 flex justify-between items-center pt-[0.5cqw]">
          <span
            style={{
              fontFamily: sans,
              fontSize: `${2.0 * scaleMod}cqw`,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#F1C3AF',
              fontWeight: 600,
            }}
          >
            {s6.preorderDates || 'January 3–31, 2027'}
          </span>
          <span
            style={{
              fontFamily: sans,
              fontSize: `${2.0 * scaleMod}cqw`,
              color: '#FDF8F0',
              fontWeight: 500,
            }}
          >
            Grace &amp; Vine Floral
          </span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center text-center gap-[2.2cqw] px-[2cqw]">
          <h2
            className="text-balance"
            style={{
              ...headingStyle,
              fontSize: `${6.4 * scaleMod}cqw`,
              color: '#FDF8F0',
            }}
          >
            {s6.headline}
          </h2>
          <div className="w-[14cqw] h-[1px]" style={{ backgroundColor: '#E2B4B2' }} />
          <p
            className="text-balance max-w-[85%]"
            style={{
              fontFamily: sans,
              fontWeight: bodyWeight,
              fontSize: `${2.8 * scaleMod}cqw`,
              lineHeight: 1.45,
              color: '#FAF6F0',
            }}
          >
            {s6.subheading || 'Reserve your flowers early. Limited availability.'}
          </p>
        </div>

        <div
          className="relative z-10 p-[2.6cqw] border rounded-sm flex flex-col items-center text-center gap-[0.9cqw]"
          style={{
            backgroundColor: 'rgba(250, 246, 240, 0.94)',
            borderColor: colors.metallicAccent,
          }}
        >
          <span
            style={{
              fontFamily: sans,
              fontSize: `${2.1 * scaleMod}cqw`,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: colors.deepAccent,
            }}
          >
            {s6.ctaLabel || 'Complete Order Form to Reserve'}
          </span>
          <span
            className="max-w-full truncate"
            style={{
              fontFamily: sans,
              fontSize: `${2.2 * scaleMod}cqw`,
              color: colors.inkPrimary,
              fontStyle: data.orderFormUrl ? 'normal' : 'italic',
            }}
          >
            {data.orderFormUrl ? data.orderFormUrl : 'Order link awaiting studio input'}
          </span>
          <div
            className="flex items-center justify-center gap-[1.8cqw] pt-[0.4cqw]"
            style={{ color: colors.deepAccent }}
          >
            <span className="inline-flex items-center gap-[0.7cqw]" style={{ fontSize: `${1.85 * scaleMod}cqw`, fontFamily: sans, fontWeight: 600 }}>
              <span className="inline-flex" style={{ width: '2.3cqw', height: '2.3cqw' }}>
                <SocialPlatformIcon platform="instagram" className="w-full h-full" />
              </span>
              {s6.footer || '@gvfloral'}
            </span>
            <span className="opacity-35">·</span>
            <span className="inline-flex" style={{ width: '2.2cqw', height: '2.2cqw' }}>
              <SocialPlatformIcon platform="tiktok" className="w-full h-full" />
            </span>
            <span className="inline-flex" style={{ width: '2.2cqw', height: '2.2cqw' }}>
              <SocialPlatformIcon platform="pinterest" className="w-full h-full" />
            </span>
            <span className="inline-flex" style={{ width: '2.2cqw', height: '2.2cqw' }}>
              <SocialPlatformIcon platform="facebook" className="w-full h-full" />
            </span>
          </div>
        </div>
      </div>
    );
  };

  // SLIDE 7 — Separate Disclaimer Slide: IMPORTANT INFORMATION
  const renderSlide7Disclaimer = () => {
    const s7 = data.slide7;
    return (
      <div className="flex-1 w-full flex flex-col justify-between px-[5.5cqw] py-[2.5cqw] gap-[1.8cqw] overflow-hidden">
        <div
          className="flex items-center justify-between gap-[2.5cqw] border-b pb-[1.5cqw]"
          style={{ borderColor: colors.borderHairline }}
        >
          <div>
            <span
              style={{
                fontFamily: sans,
                fontSize: `${1.85 * scaleMod}cqw`,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: colors.inkMuted,
                fontWeight: 600,
              }}
            >
              Preorder Notice &amp; Terms
            </span>
            <h2
              className="mt-[0.4cqw]"
              style={{
                ...headingStyle,
                fontSize: `${5.2 * scaleMod}cqw`,
                color: colors.deepAccent,
              }}
            >
              {s7.headline}
            </h2>
          </div>
          <div className="w-[16cqw] h-[9cqw] shrink-0">
            <FloralMediaFrame
              placement={currentPlacement}
              illustration={currentIllustration}
              fallbackPhotoId="roses_ivory_yellow"
              colors={colors}
              roundedClass="rounded-sm"
              borderColor={colors.borderHairline}
            />
          </div>
        </div>

        <div className="flex flex-col gap-[1.1cqw]">
          {s7.introParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              style={{
                fontFamily: sans,
                fontWeight: bodyWeight,
                fontSize: `${2.18 * scaleMod}cqw`,
                lineHeight: 1.44,
                color: colors.inkPrimary,
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-[2.4cqw]">
          <div
            className="col-span-5 p-[2.4cqw] border rounded-sm flex flex-col gap-[1cqw]"
            style={{
              backgroundColor: colors.secondarySurface,
              borderColor: colors.borderHairline,
            }}
          >
            <h3
              style={{
                fontFamily: sans,
                fontSize: `${2.05 * scaleMod}cqw`,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: colors.deepAccent,
              }}
            >
              {s7.keyDatesTitle}
            </h3>
            <div className="flex flex-col gap-[0.9cqw]">
              {s7.keyDates.map((line, idx) => (
                <p
                  key={idx}
                  style={{
                    fontFamily: sans,
                    fontSize: `${2.08 * scaleMod}cqw`,
                    lineHeight: 1.38,
                    color: colors.inkPrimary,
                    fontWeight: idx === 2 ? 600 : bodyWeight,
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div
            className="col-span-7 p-[2.4cqw] border rounded-sm flex flex-col gap-[1cqw]"
            style={{
              backgroundColor: colors.secondarySurface,
              borderColor: colors.borderHairline,
            }}
          >
            <h3
              style={{
                fontFamily: sans,
                fontSize: `${2.05 * scaleMod}cqw`,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: colors.deepAccent,
              }}
            >
              {s7.orderRequirementsTitle}
            </h3>
            <div className="flex flex-col gap-[0.9cqw]">
              {s7.orderRequirements.map((line, idx) => (
                <p
                  key={idx}
                  style={{
                    fontFamily: sans,
                    fontWeight: bodyWeight,
                    fontSize: `${2.0 * scaleMod}cqw`,
                    lineHeight: 1.38,
                    color: colors.inkPrimary,
                  }}
                >
                  {line}
                </p>
              ))}
              <div className="flex items-center gap-[0.75cqw] flex-wrap pt-[0.4cqw]">
                {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).map(
                  (method) => (
                    <PaymentMethodBadge
                      key={method}
                      method={method}
                      colors={colors}
                      sansFont={sans}
                      compact
                      scaleMod={scaleMod}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <p
          className="text-center italic"
          style={{
            fontFamily: serif,
            fontSize: `${2.6 * scaleMod}cqw`,
            lineHeight: 1.35,
            color: colors.deepAccent,
          }}
        >
          {s7.closingNote}
        </p>
      </div>
    );
  };

  const renderSlideBody = () => {
    switch (slideId) {
      case 1:
        return renderSlide1();
      case 2:
        return renderSlide2();
      case 3:
        return renderSlide3();
      case 4:
        return renderSlide4();
      case 5:
        return renderSlide5();
      case 6:
        return renderSlide6();
      case 7:
        return renderSlide7Disclaimer();
      default:
        return null;
    }
  };

  const aspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : aspectRatio === '1:1'
      ? 'aspect-square'
      : 'aspect-[4/5]';

  const exportWidthPx = aspectRatio === '9:16' ? 2160 : aspectRatio === '1:1' ? 2400 : 2160;
  const exportHeightPx = aspectRatio === '9:16' ? 3840 : aspectRatio === '1:1' ? 2400 : 2700;

  const activeArchetype = preferences.layoutArchetype || 'editorial_luxury';
  const isDarkPhotoBottom =
    (slideId === 1 && DARK_COVER_ARCHETYPES.has(activeArchetype)) || slideId === 6;

  // Legacy single illustration placement (only renders if explicitly enabled and not 'none')
  const showOverlayIllustration =
    Boolean(currentIllustration) &&
    currentIllustration?.illustrationId !== 'none' &&
    currentIllustration?.mode === 'photo_plus_illustration';

  // Active Texture Layer (Per-Slide override OR Global campaign texture)
  const activeTextureConfig = useMemo(() => {
    const perSlide = preferences.slideTextures?.[slideId];
    if (perSlide) return perSlide;
    if (preferences.textureLayer) return preferences.textureLayer;
    if (preferences.activeTextureId && preferences.activeTextureId !== 'none') {
      return {
        textureId: preferences.activeTextureId,
        visible: true,
        opacity: preferences.textureOpacity ?? 45,
        scale: 100,
        posX: 50,
        posY: 50,
        blendMode: 'multiply' as const,
      };
    }
    return undefined;
  }, [preferences.slideTextures, preferences.textureLayer, preferences.activeTextureId, preferences.textureOpacity, slideId]);

  const activeTextureMeta = useMemo(
    () =>
      activeTextureConfig?.textureId && activeTextureConfig.textureId !== 'none'
        ? TEXTURE_PRESETS.find((t) => t.id === activeTextureConfig.textureId)
        : undefined,
    [activeTextureConfig]
  );

  const textureTileUrl = useMemo(() => {
    if (!activeTextureConfig?.visible || !activeTextureConfig.textureId || activeTextureConfig.textureId === 'none') {
      return '';
    }
    return generateTextureTileDataUrl(activeTextureConfig.textureId);
  }, [activeTextureConfig]);

  // Mixed-Media Multi-Layer Canvas Stack for active slide
  const mediaLayers: CanvasMediaLayer[] = useMemo(
    () => (preferences.slideLayers?.[slideId] || []).filter((layer) => layer.visible),
    [preferences.slideLayers, slideId]
  );

  const handleLayerPointerDown = (e: React.PointerEvent<HTMLDivElement>, layer: CanvasMediaLayer) => {
    if (isHighRes || layer.locked || !onMoveLayer || !stageBodyRef.current) return;
    e.stopPropagation();
    e.preventDefault();
    onSelectLayer?.(layer.id);

    const rect = stageBodyRef.current.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = layer.x;
    const origY = layer.y;

    const handleMove = (mv: PointerEvent) => {
      const dxPct = ((mv.clientX - startX) / Math.max(1, rect.width)) * 100;
      const dyPct = ((mv.clientY - startY) / Math.max(1, rect.height)) * 100;
      onMoveLayer(
        layer.id,
        Math.max(-10, Math.min(110, Number((origX + dxPct).toFixed(1)))),
        Math.max(-10, Math.min(110, Number((origY + dyPct).toFixed(1))))
      );
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const renderMediaLayer = (layer: CanvasMediaLayer, stackIndex: number) => {
    const isInteractive = !isHighRes && !layer.locked && Boolean(onMoveLayer);
    const isSelected = !isHighRes && selectedLayerId === layer.id;
    const baseZ = layer.zDepth === 'above_text' ? 25 + stackIndex : 12 + stackIndex;

    return (
      <div
        key={layer.id}
        data-layer-id={layer.id}
        data-layer-type={layer.type}
        onPointerDown={(e) => handleLayerPointerDown(e, layer)}
        className={`absolute select-none ${
          isInteractive ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'
        }`}
        style={{
          left: `${layer.x}%`,
          top: `${layer.y}%`,
          width: `${layer.widthPct}%`,
          zIndex: baseZ,
          transform: `translate(-50%, -50%) rotate(${layer.rotation}deg)`,
          opacity: Math.max(0.05, Math.min(1, layer.opacity / 100)),
          mixBlendMode: layer.blendMode || 'normal',
          outline: isSelected ? `1.5px dashed ${colors.deepAccent}` : undefined,
          outlineOffset: '3px',
        }}
      >
        <div
          className="w-full h-full overflow-hidden"
          style={{
            transform: `scaleX(${layer.flipX ? -1 : 1}) scaleY(${layer.flipY ? -1 : 1})`,
          }}
        >
          {layer.type === 'artwork' && (
            <LargeArtworkImg
              artworkId={layer.assetId}
              customDataUrl={layer.customDataUrl}
              colors={colors}
              alt={layer.title}
              className="w-full h-auto block object-contain"
              style={{
                transform: `scale(${layer.cropScale || 1})`,
                transformOrigin: `${layer.cropX ?? 50}% ${layer.cropY ?? 50}%`,
              }}
            />
          )}
          {layer.type === 'photo' && (
            <img
              src={layer.customDataUrl || getFloralPhoto(layer.assetId, colors).src}
              alt={layer.title}
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/5] object-cover rounded-sm shadow-md block"
              style={{
                objectPosition: `${layer.cropX ?? 50}% ${layer.cropY ?? 50}%`,
                transform: `scale(${layer.cropScale || 1})`,
                transformOrigin: `${layer.cropX ?? 50}% ${layer.cropY ?? 50}%`,
              }}
            />
          )}
          {layer.type === 'decorative' && (
            <div className="w-full aspect-square flex items-center justify-center">
              <FloralIllustrationGraphic
                id={layer.assetId as FloralIllustrationId}
                tone={layer.tone || 'crimson'}
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  const isCoverSpreadTile = isCoverSpreadTexture(activeTextureConfig?.textureId);
  const repeatingTilePct = activeTextureConfig
    ? Math.max(14, activeTextureConfig.scale * 0.56)
    : 56;
  const repeatingTileSizeCss = isHighRes
    ? `${Math.max(160, Math.round((exportWidthPx * repeatingTilePct) / 100))}px ${Math.max(
        160,
        Math.round((exportWidthPx * repeatingTilePct) / 100)
      )}px`
    : `${repeatingTilePct.toFixed(2)}cqw ${repeatingTilePct.toFixed(2)}cqw`;
  const coverSpreadSizeCss = activeTextureConfig
    ? `${Math.max(100, activeTextureConfig.scale)}% ${Math.max(100, activeTextureConfig.scale)}%`
    : '100% 100%';

  return (
    <div
      className={`archival-linen w-full overflow-hidden flex flex-col justify-between relative ${
        isHighRes ? '' : `shadow-lg rounded-md ${aspectClass}`
      } ${className}`}
      style={{
        width: isHighRes ? `${exportWidthPx}px` : undefined,
        height: isHighRes ? `${exportHeightPx}px` : undefined,
        backgroundColor: colors.primarySurface,
        border: preferences.showFrameBorder
          ? `1px solid ${colors.borderHairline}`
          : undefined,
        containerType: 'inline-size',
        isolation: 'isolate',
      }}
      id={`slide-canvas-container-${slideId}`}
    >
      {/* Top Reusable Master Logo Brand Header — Present on EVERY slide, clear space preserved */}
      <div className="w-full relative z-35">
        <BrandHeader
          brandAssets={{
            ...brandAssets,
            masterLogoUrl: resolveSlideLogoUrl(slideId, brandAssets, preferences.slideLogos),
          }}
          colors={colors}
          logoHeightCqw={preferences.logoHeightCqw}
          variant="light-band"
          onRequestUploadLogo={onRequestUploadLogo}
        />
      </div>

      {/* Active Slide Content + Mixed-Media Layer Canvas */}
      <div
        ref={stageBodyRef}
        className="flex-1 w-full flex flex-col min-h-0 relative z-10 overflow-hidden"
      >
        {renderSlideBody()}

        {/* Mixed-Media Multi-Layer Artwork & Photo Stack */}
        {mediaLayers.map((layer, idx) => renderMediaLayer(layer, idx))}

        {/* Legacy Single Illustration Overlay (Explicitly Enabled Only) */}
        {showOverlayIllustration && currentIllustration && (
          <div
            className="pointer-events-none absolute z-20"
            style={{
              left: `${currentIllustration.posX}%`,
              top: `${currentIllustration.posY}%`,
              width: `${34 * (currentIllustration.scale || 1)}cqw`,
              height: `${34 * (currentIllustration.scale || 1)}cqw`,
              transform: 'translate(-50%, -50%)',
              opacity: Math.max(0.1, Math.min(1, (currentIllustration.opacity ?? 80) / 100)),
            }}
          >
            {getLargeFloralArtwork(currentIllustration.illustrationId) ? (
              <LargeArtworkImg
                artworkId={currentIllustration.illustrationId}
                colors={colors}
                className="w-full h-full object-contain"
              />
            ) : (
              <FloralIllustrationGraphic
                id={currentIllustration.illustrationId as FloralIllustrationId}
                tone={currentIllustration.tone || 'crimson'}
              />
            )}
          </div>
        )}
      </div>

      {/* Texture & Surface Layer — Real Canvas-generated seamless PNG tile / Cover-Spread */}
      {activeTextureConfig && activeTextureConfig.visible && activeTextureConfig.textureId !== 'none' && (
        <div
          aria-hidden="true"
          data-texture-id={activeTextureConfig.textureId}
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 24,
            backgroundImage: textureTileUrl
              ? `url("${textureTileUrl}")`
              : activeTextureMeta?.cssStyle,
            backgroundRepeat: isCoverSpreadTile ? 'no-repeat' : 'repeat',
            backgroundSize: isCoverSpreadTile ? coverSpreadSizeCss : repeatingTileSizeCss,
            backgroundPosition: `${activeTextureConfig.posX}% ${activeTextureConfig.posY}%`,
            opacity: Math.max(0.05, Math.min(1, activeTextureConfig.opacity / 100)),
            mixBlendMode: activeTextureConfig.blendMode || 'multiply',
          }}
        />
      )}

      {/* Consistent Studio Brand Footer with Complementary GV Monogram */}
      <div
        className="w-full relative z-35"
        style={{
          backgroundColor: isDarkPhotoBottom ? colors.deepAccent : colors.primarySurface,
        }}
      >
        <BrandFooter
          colors={colors}
          handleText={getFooterHandle()}
          showMonogram={preferences.showGvMonogramWatermark}
          onDarkSurface={isDarkPhotoBottom}
        />
      </div>
    </div>
  );
};
