import React, { useMemo, useRef } from 'react';
import {
  BrandAssetsState,
  BrandColors,
  CanvasMediaLayer,
  CarouselData,
  FloralIllustrationId,
  LayoutArchetypeId,
  NumberingStyleId,
  PricingStyleId,
  SlideAspectRatio,
  StylePreferences,
} from '../types';
import { resolveFontCss } from '../brand/brandSystem';
import { FloralIllustrationGraphic } from '../data/floralIllustrations';
import { getFloralPhoto } from '../data/floralPhotos';
import { BrandFooter, BrandHeader, BrandCornerOverlay, GvMonogram } from './BrandIdentity';
import { resolveSlideLogoUrl } from '../brand/brandSystem';
import { CoverCompositionRenderer, FloralMediaFrame, LargeArtworkImg } from './CoverCompositions';
import { getLargeFloralArtwork } from '../data/floralArtwork';
import { TEXTURE_PRESETS } from '../data/textures';
import { generateTextureTileDataUrl, isCoverSpreadTexture } from '../utils/textureEngine';
import { SocialPlatformIcon } from './SocialIcons';
import { PaymentMethodBadge } from './PaymentLogos';
import { resolveMasterValentineArchetypeId } from '../data/curatedTemplates';
import {
  isValentineSlideDarkSurface,
  renderValentineMasterSlide,
} from './valentineCampaigns/ValentineMasterSlide';
import {
  BordeauxEditorialSpineFrame,
  BookFlipFolioFrame,
  CornerFlowerDoodle,
  CrimsonRibbonStationeryFrame,
  EmbossedWaxSeal,
  GinghamAirmailLetterFrame,
  HardcoverBookCover,
  ScallopedPostageParchmentFrame,
  ValentineDualPostageStamps,
  ValentinePostmarkSeal,
  VelvetCoutureFoilFrame,
} from './SlideLayoutDecorations';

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
  onResizeLayer?: (layerId: string, widthPct: number) => void;
  onClearSelection?: () => void;
  onFocusTextArea?: (slideId: number) => void;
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
  onResizeLayer,
  onClearSelection,
  onFocusTextArea,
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

  const currentPlacement = preferences.slidePhotos?.[slideId];
  const currentIllustration = preferences.slideIllustrations?.[slideId];
  const scrimAlpha = Math.max(0.25, Math.min(0.85, (preferences.scrimIntensity || 48) / 100));
  const activeArchetype: LayoutArchetypeId =
    preferences.slideLayouts?.[slideId] || preferences.layoutArchetype || 'editorial_luxury';
  const isCoutureAtelierArchetype = activeArchetype === 'valentine_couture_atelier';
  const isMaisonEditorialArchetype = activeArchetype === 'valentine_maison_editorial';
  const isPostageArchetype = activeArchetype === 'valentine_postage';
  const isRibbonArchetype = activeArchetype === 'valentine_ribbon_heirloom';
  const isAirmailArchetype = activeArchetype === 'valentine_airmail_suite';
  const isBouquetShowcaseArchetype = activeArchetype === 'valentine_bouquet_showcase';
  const isBookFlipArchetype = activeArchetype === 'valentine_book_flip_folio';
  const isStationerySuite =
    isCoutureAtelierArchetype ||
    isMaisonEditorialArchetype ||
    isPostageArchetype ||
    isRibbonArchetype ||
    isAirmailArchetype ||
    isBouquetShowcaseArchetype ||
    isBookFlipArchetype;
  const usesArchetypeInsetShell = activeArchetype !== 'editorial_luxury';

  const isStory = aspectRatio === '9:16';
  const isSquare = aspectRatio === '1:1';
  const scaleMod = isSquare ? 0.88 : isStory ? 1.04 : 1.0;
  // Generous readable interior scale across framed stationery suites while preventing clipping
  const contentScale = isStationerySuite
    ? isSquare
      ? 0.81
      : isStory
      ? 0.96
      : 0.90
    : usesArchetypeInsetShell
    ? isSquare
      ? 0.85
      : isStory
      ? 0.98
      : 0.94
    : scaleMod;

  const fsHeading = `${(usesArchetypeInsetShell ? 5.3 : 6.0) * contentScale}cqw`;
  const fsBody = `${(usesArchetypeInsetShell ? 2.3 : 2.52) * contentScale}cqw`;
  const fsCaption = `${(usesArchetypeInsetShell ? 1.92 : 2.12) * contentScale}cqw`;
  const slidePadClass = isStationerySuite
    ? 'px-[0.5cqw] py-[0.15cqw]'
    : usesArchetypeInsetShell
    ? 'px-[2.8cqw] py-[1.4cqw]'
    : 'px-[5cqw] py-[2.5cqw]';
  const slidePadWideClass = isStationerySuite
    ? 'px-[0.5cqw] py-[0.2cqw]'
    : usesArchetypeInsetShell
    ? 'px-[3.0cqw] py-[1.5cqw]'
    : 'px-[5.5cqw] py-[2.8cqw]';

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

  // SLIDE 1 — Delegates to all Cover Studio Compositions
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
      archetypeOverride={activeArchetype}
      roseTiers={data.slide2.roseTiers}
    />
  );

  // SLIDE 2 — Rose Collection / Menu OR Studio Ordering Steps
  const renderSlide2 = () => {
    const s2 = data.slide2;
    const hasRoseMenu = s2.roseTiers && s2.roseTiers.length > 0;

    if (hasRoseMenu && isStationerySuite) {
      const tiers = s2.roseTiers!;
      const roseColors = s2.roseColors || ['Red', 'Pink', 'Light Pink', 'Yellow', 'White', 'Blue'];
      const closeLine = data.slide7.keyDates?.find((l) => /close|last\s*day/i.test(l));
      const pickupLine = data.slide7.keyDates?.find((l) => /pickup|delivery/i.test(l));
      const preOrderDateShort = closeLine
        ? closeLine.replace(/^[^:]+:\s*/i, '').replace(/\.$/, '')
        : 'January 31, 2027';
      const pickupDatesShort = pickupLine
        ? pickupLine.replace(/^[^:]+:\s*/i, '').replace(/\.$/, '')
        : 'Feb 13–14, 2027';

      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[0.4cqw] py-[0.15cqw] gap-[1.0cqw] overflow-hidden">
          {/* Classic Valentine's Stationery Title Header */}
          <div className="text-center shrink-0">
            <span
              style={{
                fontFamily: sans,
                fontSize: `${1.75 * contentScale}cqw`,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: colors.terracotta,
                fontWeight: 700,
              }}
            >
              {s2.subtitle || "Valentine's Day 2027 · Grace & Vine Floral"}
            </span>
            <h2
              className="text-balance mt-[0.2cqw]"
              style={{
                ...headingStyle,
                fontSize: `${4.45 * contentScale}cqw`,
                color: colors.deepAccent,
              }}
            >
              {s2.headline}
            </h2>
          </div>

          {/* Dates Ledger Left + Postage Stamps or Embossed Wax Seal Right */}
          <div className="flex items-center justify-between gap-[1.8cqw] shrink-0">
            <div className="flex-1 flex flex-col gap-[0.65cqw] min-w-0">
              <div
                className="flex items-baseline justify-between gap-[1.0cqw] pb-[0.35cqw] border-b"
                style={{ borderColor: colors.deepAccent }}
              >
                <span
                  style={{
                    fontFamily: sans,
                    fontSize: `${1.68 * contentScale}cqw`,
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    color: colors.deepAccent,
                  }}
                >
                  LAST DAY TO ORDER:
                </span>
                <span
                  style={{
                    fontFamily: script,
                    fontSize: `${3.15 * contentScale}cqw`,
                    color: colors.terracotta,
                    lineHeight: 0.95,
                  }}
                >
                  {preOrderDateShort}
                </span>
              </div>
              <div
                className="flex items-baseline justify-between gap-[1.0cqw] pb-[0.35cqw] border-b"
                style={{ borderColor: colors.deepAccent }}
              >
                <span
                  style={{
                    fontFamily: sans,
                    fontSize: `${1.68 * contentScale}cqw`,
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    color: colors.deepAccent,
                  }}
                >
                  PICKUP &amp; DELIVERY:
                </span>
                <span
                  style={{
                    fontFamily: script,
                    fontSize: `${3.15 * contentScale}cqw`,
                    color: colors.terracotta,
                    lineHeight: 0.95,
                  }}
                >
                  {pickupDatesShort}
                </span>
              </div>
            </div>

            {isRibbonArchetype || isCoutureAtelierArchetype || isMaisonEditorialArchetype ? (
              <EmbossedWaxSeal colors={colors} sizeCqw={8.2 * contentScale} label="02·14" />
            ) : (
              <ValentineDualPostageStamps colors={colors} scaleMod={contentScale * 0.8} />
            )}
          </div>

          {/* Preorder Price & Rose Count Menu Ledger (Supports 25–200 Rose Tiers cleanly) */}
          <div
            className="flex-1 min-h-0 flex flex-col justify-center gap-[0.45cqw] px-[1.5cqw] py-[0.8cqw] border rounded-xs"
            style={{
              backgroundColor: 'rgba(255, 252, 247, 0.92)',
              borderColor: colors.metallicAccent,
            }}
          >
            <div
              className="flex items-center justify-between border-b pb-[0.3cqw] shrink-0"
              style={{ borderColor: colors.borderHairline }}
            >
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.65 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: colors.inkPrimary,
                }}
              >
                Rose Count · 25 to 200 Stems
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.65 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: colors.deepAccent,
                }}
              >
                Preorder Price
              </span>
            </div>

            <div
              className={
                tiers.length > 4
                  ? 'grid grid-cols-2 gap-x-[2.2cqw] content-evenly flex-1 min-h-0'
                  : 'flex flex-col justify-evenly gap-[0.5cqw] flex-1 min-h-0'
              }
            >
              {tiers.map((tier, idx) => {
                const hasPrice = Boolean(tier.price && tier.price.trim().length > 0);
                const isTwoCol = tiers.length > 4;
                const showBottomLine = isTwoCol ? idx < tiers.length - 2 : idx < tiers.length - 1;
                return (
                  <div
                    key={tier.id}
                    className={`flex items-center justify-between gap-[0.8cqw] ${
                      isTwoCol ? 'py-[0.85cqw]' : 'py-[0.75cqw]'
                    }`}
                    style={{
                      borderBottom: showBottomLine
                        ? `1px dashed ${colors.borderHairline}`
                        : undefined,
                    }}
                  >
                    <div className="flex items-center gap-[0.9cqw] min-w-0 flex-1">
                      {renderNumberBadge(idx, true)}
                      <div className="min-w-0 flex-1">
                        <span
                          className="block leading-tight"
                          style={{
                            fontFamily: serif,
                            fontSize: `${(isTwoCol ? 2.65 : 2.95) * contentScale}cqw`,
                            fontWeight: Math.max(700, headingWeight),
                            color: colors.deepAccent,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {tier.stemCount}
                        </span>
                        <span
                          className="block leading-tight truncate"
                          style={{
                            fontFamily: sans,
                            fontSize: `${(isTwoCol ? 1.52 : 1.72) * contentScale}cqw`,
                            fontWeight: 500,
                            color: colors.inkPrimary,
                          }}
                        >
                          {tier.colorRule}
                        </span>
                      </div>
                    </div>
                    {hasPrice ? (
                      <span
                        className="shrink-0 px-[1.15cqw] py-[0.26cqw] rounded-xs border"
                        style={{
                          backgroundColor: colors.deepAccent,
                          borderColor: colors.metallicAccent,
                          color: '#FAF2E8',
                          fontFamily: serif,
                          fontSize: `${(isTwoCol ? 2.2 : 2.65) * contentScale}cqw`,
                          fontWeight: 700,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {tier.price}
                      </span>
                    ) : (
                      <span
                        aria-label="Blank price slot"
                        className="shrink-0 px-[1.0cqw] py-[0.22cqw] rounded-xs border-b-2 text-center"
                        style={{
                          minWidth: isTwoCol ? '5.4cqw' : '6.8cqw',
                          borderColor: colors.metallicAccent,
                          color: colors.inkMuted,
                          fontFamily: serif,
                          fontSize: `${(isTwoCol ? 1.9 : 2.3) * contentScale}cqw`,
                        }}
                      >
                        &nbsp;
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Swatches + Signature Seal */}
          <div className="flex items-end justify-between gap-[1.2cqw] shrink-0">
            <div className="flex flex-col gap-[0.4cqw] min-w-0 flex-1">
              <div className="flex items-center gap-[1.0cqw] flex-wrap">
                {roseColors.map((colorName) => (
                  <div key={colorName} className="flex items-center gap-[0.4cqw]">
                    <span
                      className="w-[1.5cqw] h-[1.5cqw] rounded-full border shrink-0"
                      style={{
                        backgroundColor: COLOR_SWATCH_HEX[colorName] || '#E2B4B2',
                        borderColor: colors.borderHairline,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: sans,
                        fontSize: `${1.72 * contentScale}cqw`,
                        fontWeight: 600,
                        color: colors.inkPrimary,
                      }}
                    >
                      {colorName}
                    </span>
                  </div>
                ))}
              </div>
              {s2.colorNote && (
                <span
                  className="leading-snug"
                  style={{
                    fontFamily: sans,
                    fontSize: `${1.62 * contentScale}cqw`,
                    color: colors.inkPrimary,
                    fontStyle: 'italic',
                  }}
                >
                  {s2.colorNote}
                </span>
              )}
            </div>

            {!isRibbonArchetype && !isCoutureAtelierArchetype && !isMaisonEditorialArchetype && (
              <ValentinePostmarkSeal colors={colors} sizeCqw={8.2 * contentScale} />
            )}
          </div>
        </div>
      );
    }

    if (hasRoseMenu) {
      const tiers = s2.roseTiers!;
      const roseColors = s2.roseColors || ['Red', 'Pink', 'Light Pink', 'Yellow', 'White', 'Blue'];

      return (
        <div className={`flex-1 w-full flex flex-col justify-between ${slidePadClass} gap-[1.6cqw] overflow-hidden`}>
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
                tiers.length > 4 ? 'grid-cols-2 gap-x-[2.4cqw] content-evenly' : 'grid-cols-1 content-evenly'
              } flex-1 min-h-0 px-[2.2cqw] py-[1.4cqw] border rounded-sm`}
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
                    className="flex items-center justify-between gap-[1.0cqw] py-[0.95cqw]"
                    style={{
                      borderBottomWidth: showDivider ? '1px' : '0px',
                      borderBottomStyle: 'solid',
                      borderBottomColor: colors.borderHairline,
                    }}
                  >
                    <div className="flex items-center gap-[1.0cqw] min-w-0">
                      {renderNumberBadge(idx, true)}
                      <div className="min-w-0">
                        <span
                          className="block leading-tight"
                          style={{
                            fontFamily: serif,
                            fontSize: isTwoCol ? `${2.4 * scaleMod}cqw` : `${3.05 * scaleMod}cqw`,
                            fontWeight: Math.max(600, headingWeight),
                            color: colors.deepAccent,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {tier.stemCount}
                        </span>
                        <span
                          className="block leading-tight truncate"
                          style={{
                            fontFamily: sans,
                            fontSize: isTwoCol ? `${1.48 * contentScale}cqw` : `${1.8 * contentScale}cqw`,
                            color: colors.inkPrimary,
                            fontWeight: 500,
                          }}
                        >
                          {tier.colorRule}
                        </span>
                      </div>
                    </div>
                    {hasPrice ? (
                      <span
                        className="shrink-0 px-[1.15cqw] py-[0.35cqw] rounded-xs border"
                        style={{
                          backgroundColor: colors.deepAccent,
                          color: '#FAF6F0',
                          borderColor: colors.deepAccent,
                          fontFamily: sans,
                          fontSize: isTwoCol ? `${2.05 * scaleMod}cqw` : `${2.5 * scaleMod}cqw`,
                          fontWeight: 800,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {tier.price}
                      </span>
                    ) : (
                      <span
                        aria-label="Blank price slot"
                        className="shrink-0 px-[1.0cqw] py-[0.25cqw] border-b-2 text-center"
                        style={{
                          minWidth: isTwoCol ? '5.6cqw' : '7.0cqw',
                          borderColor: colors.metallicAccent,
                          color: colors.inkMuted,
                          fontFamily: serif,
                          fontSize: isTwoCol ? `${1.95 * scaleMod}cqw` : `${2.3 * scaleMod}cqw`,
                        }}
                      >
                        &nbsp;
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={`grid grid-cols-2 ${tiers.length > 4 ? 'gap-[1.15cqw]' : 'gap-[1.7cqw]'} flex-1 min-h-0 content-center`}>
              {tiers.map((tier, idx) => {
                const hasPrice = Boolean(tier.price && tier.price.trim().length > 0);
                const isDarkTile = pricingStyle === 'dark_luxury_tiles';
                const isBadgeGrid = pricingStyle === 'badge_grid';
                const dense = tiers.length > 4;

                if (isDarkTile) {
                  return (
                    <div
                      key={tier.id}
                      className={`flex flex-col justify-between ${dense ? 'px-[1.8cqw] py-[1.05cqw]' : 'px-[2.4cqw] py-[1.8cqw]'} border rounded-sm`}
                      style={{
                        backgroundColor: colors.deepAccent,
                        borderColor: colors.metallicAccent,
                      }}
                    >
                      <div className="flex items-center justify-between gap-[0.9cqw]">
                        <span
                          style={{
                            fontFamily: serif,
                            fontSize: `${(dense ? 2.55 : 3.25) * scaleMod}cqw`,
                            fontWeight: Math.max(600, headingWeight),
                            color: '#FDF8F0',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {tier.stemCount}
                        </span>
                        <span
                          className="shrink-0 px-[1.0cqw] py-[0.25cqw] rounded-xs"
                          style={{
                            minWidth: '5.5cqw',
                            textAlign: 'center',
                            backgroundColor: hasPrice ? '#FAF6F0' : 'rgba(250,246,240,0.12)',
                            border: hasPrice ? undefined : `1px solid ${colors.metallicAccent}`,
                            color: hasPrice ? colors.deepAccent : '#F1C3AF',
                            fontFamily: sans,
                            fontSize: `${(dense ? 2.1 : 2.5) * scaleMod}cqw`,
                            fontWeight: 800,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {hasPrice ? tier.price : '\u00A0'}
                        </span>
                      </div>
                      <span
                        className="leading-snug mt-[0.3cqw] truncate"
                        style={{
                          fontFamily: sans,
                          fontWeight: 500,
                          fontSize: `${(dense ? 1.45 : 1.72) * contentScale}cqw`,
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
                        className={`flex items-center justify-between ${dense ? 'px-[1.5cqw] py-[0.65cqw]' : 'px-[2cqw] py-[1cqw]'}`}
                        style={{ backgroundColor: colors.deepAccent }}
                      >
                        <span
                          style={{
                            fontFamily: sans,
                            fontSize: `${(dense ? 1.55 : 1.8) * scaleMod}cqw`,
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
                            minWidth: '4.6cqw',
                            textAlign: 'right',
                            fontFamily: sans,
                            fontSize: `${(dense ? 2.1 : 2.55) * scaleMod}cqw`,
                            fontWeight: 800,
                            color: '#FDF8F0',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {hasPrice ? tier.price : '\u00A0'}
                        </span>
                      </div>
                      <div className={dense ? 'px-[1.5cqw] py-[0.65cqw]' : 'px-[2cqw] py-[1.1cqw]'}>
                        <span
                          className="leading-snug block truncate"
                          style={{
                            fontFamily: sans,
                            fontWeight: 500,
                            fontSize: `${(dense ? 1.48 : 1.78) * contentScale}cqw`,
                            color: colors.inkPrimary,
                          }}
                        >
                          {tier.colorRule}
                        </span>
                      </div>
                    </div>
                  );
                }

                // Default: editorial_card with ultra-clean price box or blank underline
                return (
                  <div
                    key={tier.id}
                    className={`flex flex-col justify-between ${dense ? 'px-[1.8cqw] py-[1.0cqw]' : 'px-[2.4cqw] py-[1.7cqw]'} border rounded-sm`}
                    style={{
                      backgroundColor: colors.secondarySurface,
                      borderColor: colors.borderHairline,
                    }}
                  >
                    <div className="flex items-center justify-between gap-[0.9cqw]">
                      <span
                        style={{
                          fontFamily: serif,
                          fontSize: `${(dense ? 2.6 : 3.3) * scaleMod}cqw`,
                          fontWeight: Math.max(600, headingWeight),
                          color: colors.deepAccent,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {tier.stemCount}
                      </span>
                      {hasPrice ? (
                        <span
                          className="shrink-0 px-[1.15cqw] py-[0.28cqw] rounded-xs border"
                          style={{
                            backgroundColor: colors.primarySurface,
                            borderColor: colors.deepAccent,
                            fontFamily: sans,
                            fontSize: `${(dense ? 2.15 : 2.6) * scaleMod}cqw`,
                            fontWeight: 800,
                            color: colors.deepAccent,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {tier.price}
                        </span>
                      ) : (
                        <span
                          aria-label="Blank price slot"
                          className="shrink-0 px-[0.9cqw] py-[0.22cqw] border-b-2 text-center"
                          style={{
                            minWidth: '5.5cqw',
                            borderColor: colors.metallicAccent,
                            fontFamily: serif,
                            fontSize: `${(dense ? 1.95 : 2.3) * scaleMod}cqw`,
                          }}
                        >
                          &nbsp;
                        </span>
                      )}
                    </div>
                    <span
                      className="leading-snug truncate"
                      style={{
                        fontFamily: sans,
                        fontWeight: Math.max(500, bodyWeight),
                        fontSize: `${(dense ? 1.48 : 1.78) * contentScale}cqw`,
                        color: colors.inkPrimary,
                        marginTop: '0.28cqw',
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
                  fontWeight: Math.max(500, bodyWeight),
                  fontSize: `${1.96 * scaleMod}cqw`,
                  color: colors.inkPrimary,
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
      <div className={`flex-1 w-full grid grid-cols-12 gap-[2.6cqw] ${slidePadClass} overflow-hidden items-stretch`}>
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
        <div className={`flex-1 w-full flex flex-col justify-between ${slidePadWideClass} gap-[1.3cqw] overflow-hidden`}>
          <div className="text-center flex flex-col items-center gap-[0.4cqw] shrink-0">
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

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.4cqw] items-stretch">
            <div className="col-span-5 h-full min-h-0">
              <FloralMediaFrame
                placement={currentPlacement}
                illustration={currentIllustration}
                fallbackPhotoId="ribbon_babys_breath"
                colors={colors}
                roundedClass="rounded-sm"
                borderColor={colors.borderHairline}
              />
            </div>

            <div className="col-span-7 flex flex-col justify-center gap-[1.5cqw] min-w-0">
              <div className="flex flex-col gap-[1.3cqw]">
                {addOns.map((addon, idx) => {
                  const isDarkTile = pricingStyle === 'dark_luxury_tiles';
                  return (
                    <div
                      key={addon.id}
                      className="p-[2.0cqw] border rounded-sm flex flex-col gap-[0.55cqw]"
                      style={{
                        backgroundColor: isDarkTile ? colors.deepAccent : colors.secondarySurface,
                        borderColor: isDarkTile ? colors.metallicAccent : colors.borderHairline,
                      }}
                    >
                      <div className="flex items-center justify-between gap-[1.2cqw]">
                        <div className="flex items-center gap-[1.0cqw] min-w-0 flex-1">
                          {pricingStyle === 'ledger_rows' && renderNumberBadge(idx, true)}
                          <h3
                            style={{
                              fontFamily: serif,
                              fontSize: `${2.95 * contentScale}cqw`,
                              fontWeight: Math.max(600, headingWeight),
                              color: isDarkTile ? '#FDF8F0' : colors.deepAccent,
                              lineHeight: 1.15,
                            }}
                          >
                            {addon.name}
                          </h3>
                        </div>
                        <span
                          className="shrink-0 px-[1.2cqw] py-[0.35cqw] rounded-xs border"
                          style={{
                            backgroundColor: isDarkTile ? '#FAF6F0' : colors.deepAccent,
                            borderColor: isDarkTile ? colors.metallicAccent : colors.deepAccent,
                            fontFamily: sans,
                            fontSize: `${2.45 * contentScale}cqw`,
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
                            fontSize: `${1.95 * contentScale}cqw`,
                            color: isDarkTile ? '#F1C3AF' : colors.inkPrimary,
                            lineHeight: 1.35,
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
                  className="p-[2.1cqw] border rounded-sm flex flex-col gap-[0.5cqw]"
                  style={{
                    backgroundColor: colors.deepAccent,
                    borderColor: colors.metallicAccent,
                    color: '#FDF8F0',
                  }}
                >
                  <span
                    style={{
                      fontFamily: sans,
                      fontSize: `${1.75 * contentScale}cqw`,
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: '#F1C3AF',
                    }}
                  >
                    Valentine&apos;s Special
                  </span>
                  <p
                    style={{
                      fontFamily: serif,
                      fontSize: `${2.68 * contentScale}cqw`,
                      lineHeight: 1.28,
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
      <div className={`flex-1 w-full flex flex-col justify-between ${slidePadWideClass} gap-[1.8cqw] overflow-hidden`}>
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
      <div className={`flex-1 w-full grid grid-cols-12 gap-[2.2cqw] ${slidePadWideClass} overflow-hidden items-stretch`}>
        <div className="col-span-7 flex flex-col justify-center gap-[1.4cqw] min-w-0">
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
              className="mt-[0.3cqw] text-balance"
              style={{
                ...headingStyle,
                fontSize: fsHeading,
                color: colors.deepAccent,
              }}
            >
              {s4.headline}
            </h2>
          </div>

          <div className="flex flex-col gap-[1.0cqw]">
            {s4.items.map((policy, idx) => (
              <div
                key={idx}
                className="flex items-center gap-[1.4cqw] px-[1.8cqw] py-[1.25cqw] border rounded-sm"
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: colors.borderHairline,
                }}
              >
                {renderNumberBadge(idx, true)}
                <p
                  style={{
                    fontFamily: sans,
                    fontSize: `${2.24 * contentScale}cqw`,
                    fontWeight: Math.max(500, bodyWeight),
                    lineHeight: 1.36,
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
        <div className={`flex-1 w-full flex flex-col justify-between ${slidePadWideClass} gap-[1.2cqw] overflow-hidden`}>
          <div className="grid grid-cols-12 gap-[2.0cqw] items-center shrink-0">
            <div className="col-span-7 flex flex-col gap-[0.4cqw]">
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
                className="text-balance"
                style={{
                  ...headingStyle,
                  fontSize: fsHeading,
                  color: colors.deepAccent,
                }}
              >
                {s5.headline}
              </h2>
            </div>
            <div className="col-span-5 h-[11.2cqw]">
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

          <div className="flex flex-col gap-[1.1cqw] my-auto">
            {stepsToShow.slice(0, 3).map((stepText, idx) => (
              <div
                key={idx}
                className="flex items-center gap-[1.6cqw] px-[2.0cqw] py-[1.45cqw] border rounded-sm"
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: colors.borderHairline,
                }}
              >
                {renderNumberBadge(idx, true)}
                <p
                  style={{
                    fontFamily: sans,
                    fontSize: `${2.32 * contentScale}cqw`,
                    fontWeight: Math.max(500, bodyWeight),
                    lineHeight: 1.36,
                    color: colors.inkPrimary,
                  }}
                >
                  {stepText}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[1.6cqw] shrink-0">
            <div
              className="col-span-7 p-[1.6cqw] border rounded-sm flex flex-col justify-center gap-[0.7cqw]"
              style={{
                backgroundColor: colors.primarySurface,
                borderColor: colors.borderHairline,
              }}
            >
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.72 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: colors.inkPrimary,
                }}
              >
                Accepted Payment Methods
              </span>
              <div className="flex items-center gap-[0.75cqw] flex-wrap">
                {payments.map((method) => (
                  <PaymentMethodBadge
                    key={method}
                    method={method}
                    colors={colors}
                    sansFont={sans}
                    compact
                    scaleMod={contentScale}
                  />
                ))}
              </div>
            </div>

            <div
              className="col-span-5 p-[1.6cqw] border rounded-sm flex flex-col justify-center gap-[0.45cqw]"
              style={{
                backgroundColor: colors.deepAccent,
                borderColor: colors.metallicAccent,
              }}
            >
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.72 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#F1C3AF',
                }}
              >
                {s5.orderFormLabel || 'Order Form Link'}
              </span>
              <p
                className="break-words leading-snug"
                style={{
                  fontFamily: sans,
                  fontSize: `${1.92 * contentScale}cqw`,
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
      <div className={`flex-1 w-full flex flex-col justify-between ${slidePadWideClass} gap-[1.8cqw] overflow-hidden`}>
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

    if (isStationerySuite) {
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[0.4cqw] py-[0.15cqw] gap-[1.2cqw] overflow-hidden">
          <div className="flex items-start justify-between gap-[1.8cqw] shrink-0">
            <div className="flex flex-col gap-[0.35cqw] min-w-0 flex-1">
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.6 * contentScale}cqw`,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: colors.terracotta,
                  fontWeight: 700,
                }}
              >
                {s6.preorderDates || 'January 3–31, 2027'}
              </span>
              <h2
                className="text-balance"
                style={{
                  ...headingStyle,
                  fontSize: `${4.6 * contentScale}cqw`,
                  color: colors.deepAccent,
                }}
              >
                {s6.headline}
              </h2>
            </div>
            {isRibbonArchetype ? (
              <EmbossedWaxSeal colors={colors} sizeCqw={8.2 * contentScale} label="02·14" />
            ) : (
              <ValentineDualPostageStamps colors={colors} scaleMod={contentScale * 0.74} />
            )}
          </div>

          <div className="flex-1 min-h-0 relative w-full flex items-center justify-center">
            <div
              className={`w-full h-full p-[0.8cqw] border overflow-hidden ${
                isAirmailArchetype ? 'rounded-sm' : 'rounded-t-[24cqw]'
              }`}
              style={{
                backgroundColor: colors.secondarySurface,
                borderColor: colors.metallicAccent,
              }}
            >
              <FloralMediaFrame
                placement={currentPlacement}
                illustration={currentIllustration}
                fallbackPhotoId="grand_hundred_bouquet"
                colors={colors}
                roundedClass={isAirmailArchetype ? 'rounded-xs' : 'rounded-t-[23cqw]'}
                borderColor={colors.borderHairline}
              />
            </div>
          </div>

          <div
            className="p-[1.6cqw] border rounded-xs flex flex-col items-center text-center gap-[0.6cqw] shrink-0"
            style={{
              backgroundColor: 'rgba(255, 252, 247, 0.94)',
              borderColor: colors.deepAccent,
            }}
          >
            <p
              style={{
                fontFamily: serif,
                fontSize: `${2.45 * contentScale}cqw`,
                fontStyle: 'italic',
                lineHeight: 1.28,
                color: colors.inkPrimary,
              }}
            >
              {s6.subheading || 'Reserve your flowers early. Limited availability.'}
            </p>
            <span
              className="px-[2.2cqw] py-[0.5cqw] rounded-xs"
              style={{
                backgroundColor: colors.deepAccent,
                color: '#FAF2E8',
                fontFamily: sans,
                fontSize: `${1.78 * contentScale}cqw`,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {s6.ctaLabel || 'Complete Order Form to Reserve'}
            </span>
            <div className="flex items-center justify-between w-full gap-[1cqw] pt-[0.25cqw]">
              <span
                className="break-words text-left leading-tight"
                style={{
                  fontFamily: sans,
                  fontSize: `${1.82 * contentScale}cqw`,
                  fontWeight: 600,
                  color: colors.inkPrimary,
                }}
              >
                {data.orderFormUrl ? data.orderFormUrl : s6.footer || '@gvfloral'}
              </span>
              {!isRibbonArchetype && <ValentinePostmarkSeal colors={colors} sizeCqw={7.5 * contentScale} />}
            </div>
          </div>
        </div>
      );
    }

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
            className="max-w-full break-words leading-snug"
            style={{
              fontFamily: sans,
              fontSize: `${2.05 * scaleMod}cqw`,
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
      <div className={`flex-1 w-full flex flex-col justify-between ${slidePadWideClass} gap-[1.0cqw] overflow-hidden`}>
        <div
          className="flex items-center justify-between gap-[2.0cqw] border-b pb-[0.95cqw] shrink-0"
          style={{ borderColor: colors.borderHairline }}
        >
          <div className="min-w-0">
            <span
              style={{
                fontFamily: sans,
                fontSize: `${1.68 * contentScale}cqw`,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: colors.inkMuted,
                fontWeight: 600,
              }}
            >
              Preorder Notice &amp; Terms
            </span>
            <h2
              className="mt-[0.25cqw] text-balance"
              style={{
                ...headingStyle,
                fontSize: `${4.65 * contentScale}cqw`,
                color: colors.deepAccent,
              }}
            >
              {s7.headline}
            </h2>
          </div>
          <div className="w-[14cqw] h-[7.6cqw] shrink-0">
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

        <div className="flex flex-col gap-[0.75cqw]">
          {s7.introParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              style={{
                fontFamily: sans,
                fontWeight: Math.max(500, bodyWeight),
                fontSize: `${2.05 * contentScale}cqw`,
                lineHeight: 1.38,
                color: colors.inkPrimary,
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-[1.8cqw] items-stretch">
          <div
            className="col-span-5 p-[1.8cqw] border rounded-sm flex flex-col gap-[0.7cqw]"
            style={{
              backgroundColor: colors.secondarySurface,
              borderColor: colors.borderHairline,
            }}
          >
            <h3
              style={{
                fontFamily: sans,
                fontSize: `${1.92 * contentScale}cqw`,
                fontWeight: 700,
                letterSpacing: '0.13em',
                color: colors.deepAccent,
              }}
            >
              {s7.keyDatesTitle}
            </h3>
            <div className="flex flex-col gap-[0.65cqw]">
              {s7.keyDates.map((line, idx) => (
                <p
                  key={idx}
                  style={{
                    fontFamily: sans,
                    fontSize: `${1.92 * contentScale}cqw`,
                    lineHeight: 1.32,
                    color: colors.inkPrimary,
                    fontWeight: idx === 2 ? 700 : Math.max(500, bodyWeight),
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div
            className="col-span-7 p-[1.8cqw] border rounded-sm flex flex-col gap-[0.7cqw]"
            style={{
              backgroundColor: colors.secondarySurface,
              borderColor: colors.borderHairline,
            }}
          >
            <h3
              style={{
                fontFamily: sans,
                fontSize: `${1.92 * contentScale}cqw`,
                fontWeight: 700,
                letterSpacing: '0.13em',
                color: colors.deepAccent,
              }}
            >
              {s7.orderRequirementsTitle}
            </h3>
            <div className="flex flex-col gap-[0.65cqw]">
              {s7.orderRequirements.map((line, idx) => (
                <p
                  key={idx}
                  style={{
                    fontFamily: sans,
                    fontWeight: Math.max(500, bodyWeight),
                    fontSize: `${1.92 * contentScale}cqw`,
                    lineHeight: 1.32,
                    color: colors.inkPrimary,
                  }}
                >
                  {line}
                </p>
              ))}
              <div className="flex items-center gap-[0.6cqw] flex-wrap pt-[0.25cqw]">
                {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).map(
                  (method) => (
                    <PaymentMethodBadge
                      key={method}
                      method={method}
                      colors={colors}
                      sansFont={sans}
                      compact
                      scaleMod={contentScale}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <p
          className="text-center italic shrink-0"
          style={{
            fontFamily: serif,
            fontSize: `${2.32 * contentScale}cqw`,
            lineHeight: 1.28,
            color: colors.deepAccent,
          }}
        >
          {s7.closingNote}
        </p>
      </div>
    );
  };

  const wrapSlideWithArchetypeDesign = (innerNode: React.ReactNode) => {
    if (slideId === 1) return innerNode;

    // 0E. Velvet Atelier & Gold Foil '27 — Jewel velvet stripes + double gold-foil scalloped champagne card
    if (activeArchetype === 'valentine_couture_atelier') {
      return (
        <VelvetCoutureFoilFrame colors={colors}>
          {slideId !== 2 && slideId !== 6 && (
            <div
              className="flex items-center justify-between pb-[0.5cqw] mb-[0.3cqw] border-b shrink-0"
              style={{ borderColor: colors.metallicAccent }}
            >
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.45 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: colors.deepAccent,
                }}
              >
                VELVET ATELIER · ’27
              </span>
              <span
                style={{
                  fontFamily: script,
                  fontSize: `${2.55 * contentScale}cqw`,
                  color: colors.terracotta,
                  lineHeight: 0.9,
                }}
              >
                Valentine Collection
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.45 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: colors.inkMuted,
                }}
              >
                0{slideId} / 07
              </span>
            </div>
          )}
          <div className="flex-1 min-h-0 flex flex-col justify-between overflow-hidden">
            {innerNode}
          </div>
          {slideId !== 2 && slideId !== 6 && (
            <div className="flex items-center justify-between pt-[0.35cqw] shrink-0">
              <span
                style={{
                  fontFamily: script,
                  fontSize: `${2.45 * contentScale}cqw`,
                  color: colors.deepAccent,
                }}
              >
                Handcrafted by Grace &amp; Vine
              </span>
              <EmbossedWaxSeal colors={colors} sizeCqw={5.2 * contentScale} label="02·14" />
            </div>
          )}
        </VelvetCoutureFoilFrame>
      );
    }

    // 0F. Bordeaux Ribbon & Folio '27 — Asymmetric deep jewel spine + framed porcelain stationery card
    if (activeArchetype === 'valentine_maison_editorial') {
      if (slideId === 1) {
        return (
          <HardcoverBookCover
            s1={data.slide1}
            colors={colors}
            headingFont={serif}
            bodyFont={sans}
            scriptFont={script}
            scaleMod={contentScale}
            editionLabel="BORDEAUX FOLIO EDITION · ’27"
          />
        );
      }
      return (
        <BordeauxEditorialSpineFrame
          colors={colors}
          slideNumber={slideId}
          serifFont={serif}
          sansFont={sans}
        >
          {innerNode}
        </BordeauxEditorialSpineFrame>
      );
    }

    // 0H. French Book Flip Folio '27 — Open Hardcover Book Spread with Central Spine Gutter & Gold Leaf Edges
    if (activeArchetype === 'valentine_book_flip_folio') {
      if (slideId === 1) {
        return (
          <HardcoverBookCover
            s1={data.slide1}
            colors={colors}
            headingFont={serif}
            bodyFont={sans}
            scriptFont={script}
            scaleMod={contentScale}
            editionLabel="ARCHIVAL FOLIO · NO. 01/27"
          />
        );
      }
      return (
        <BookFlipFolioFrame
          colors={colors}
          slideNumber={slideId}
          serifFont={serif}
          sansFont={sans}
          scriptFont={script}
        >
          {innerNode}
        </BookFlipFolioFrame>
      );
    }

    // 1. Valentine Love-Letter Postage & All Rose Bouquets — Full Scalloped Cream Postage Stamp + Crimson Stripes
    if (activeArchetype === 'valentine_postage' || activeArchetype === 'valentine_bouquet_showcase') {
      const editionLabel =
        activeArchetype === 'valentine_bouquet_showcase' ? 'BOUQUET SHOWCASE' : 'POSTAGE EDITION';
      return (
        <ScallopedPostageParchmentFrame colors={colors}>
          {slideId !== 2 && slideId !== 6 && (
            <div className="flex items-center justify-between pb-[0.55cqw] mb-[0.3cqw] border-b shrink-0" style={{ borderColor: colors.borderHairline }}>
              <span
                style={{
                  fontFamily: serif,
                  fontSize: `${2.05 * contentScale}cqw`,
                  fontWeight: 700,
                  fontStyle: 'italic',
                  color: colors.terracotta,
                }}
              >
                02 / 14 · Grace &amp; Vine Floral
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.62 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: colors.deepAccent,
                }}
              >
                SLIDE 0{slideId} · {editionLabel}
              </span>
            </div>
          )}
          <div className="flex-1 min-h-0 flex flex-col justify-between overflow-hidden">
            {innerNode}
          </div>
          {slideId !== 2 && slideId !== 6 && (
            <div className="flex items-center justify-between pt-[0.4cqw] shrink-0">
              <span
                style={{
                  fontFamily: script,
                  fontSize: `${2.85 * contentScale}cqw`,
                  color: colors.deepAccent,
                }}
              >
                02/14
              </span>
              <ValentinePostmarkSeal colors={colors} sizeCqw={7.6 * contentScale} />
            </div>
          )}
        </ScallopedPostageParchmentFrame>
      );
    }

    // 1B. Crimson Ribbon Heirloom — Velvet Burgundy Mat + Gold Filigree Stationery + Wax Seal
    if (activeArchetype === 'valentine_ribbon_heirloom') {
      return (
        <CrimsonRibbonStationeryFrame colors={colors}>
          {slideId !== 2 && slideId !== 6 && (
            <div className="flex items-center justify-between pb-[0.55cqw] mb-[0.35cqw] border-b shrink-0" style={{ borderColor: colors.metallicAccent }}>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.42 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: colors.deepAccent,
                }}
              >
                HEIRLOOM EDITION · ’27
              </span>
              <span
                style={{
                  fontFamily: script,
                  fontSize: `${2.55 * contentScale}cqw`,
                  color: colors.terracotta,
                  lineHeight: 0.9,
                }}
              >
                Valentine Archive
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.42 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: colors.inkMuted,
                }}
              >
                NO. 0{slideId}
              </span>
            </div>
          )}
          <div className="flex-1 min-h-0 flex flex-col justify-between overflow-hidden">
            {innerNode}
          </div>
          {slideId !== 2 && slideId !== 6 && (
            <div className="flex items-center justify-between pt-[0.4cqw] shrink-0">
              <span
                style={{
                  fontFamily: script,
                  fontSize: `${2.45 * contentScale}cqw`,
                  color: colors.deepAccent,
                }}
              >
                With Love, Grace &amp; Vine
              </span>
              <EmbossedWaxSeal colors={colors} sizeCqw={5.4 * contentScale} label="02·14" />
            </div>
          )}
        </CrimsonRibbonStationeryFrame>
      );
    }

    // 1C. Blush Gingham & Airmail Stamps — Par Avion Trim + Perforated Cream Letter
    if (activeArchetype === 'valentine_airmail_suite') {
      return (
        <GinghamAirmailLetterFrame colors={colors}>
          {slideId !== 2 && slideId !== 6 && (
            <div className="flex items-center justify-between pb-[0.55cqw] mb-[0.35cqw] border-b shrink-0" style={{ borderColor: colors.borderHairline }}>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: `${1.4 * contentScale}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: colors.deepAccent,
                }}
              >
                PAR AVION · LETTER 0{slideId}
              </span>
              <span
                style={{
                  fontFamily: serif,
                  fontSize: `${1.75 * contentScale}cqw`,
                  fontStyle: 'italic',
                  color: colors.terracotta,
                }}
              >
                Grace &amp; Vine Floral · Feb 14
              </span>
            </div>
          )}
          <div className="flex-1 min-h-0 flex flex-col justify-between overflow-hidden">
            {innerNode}
          </div>
          {slideId !== 2 && slideId !== 6 && (
            <div className="flex items-center justify-between pt-[0.4cqw] shrink-0">
              <span
                style={{
                  fontFamily: script,
                  fontSize: `${2.5 * contentScale}cqw`,
                  color: colors.terracotta,
                }}
              >
                Postage Paid · @gvfloral
              </span>
              <ValentinePostmarkSeal colors={colors} sizeCqw={7.6 * contentScale} />
            </div>
          )}
        </GinghamAirmailLetterFrame>
      );
    }

    // Slide 6 defaults to dark full-bleed photo unless styled by an envelope/mat archetype
    if (slideId === 6 && !DARK_COVER_ARCHETYPES.has(activeArchetype)) {
      if (activeArchetype === 'luxury_invitation') {
        return (
          <div className="flex-1 w-full p-[2.6cqw] flex overflow-hidden" style={{ backgroundColor: colors.secondarySurface }}>
            <div className="flex-1 w-full border p-[0.8cqw] flex overflow-hidden" style={{ borderColor: colors.metallicAccent }}>
              <div className="flex-1 w-full flex flex-col overflow-hidden relative">{innerNode}</div>
            </div>
          </div>
        );
      }
      if (activeArchetype === 'atelier_arch') {
        return (
          <div className="flex-1 w-full p-[2.2cqw] flex overflow-hidden" style={{ backgroundColor: colors.primarySurface }}>
            <div
              className="flex-1 w-full flex flex-col overflow-hidden border"
              style={{ borderRadius: '26cqw 26cqw 1cqw 1cqw', borderColor: colors.metallicAccent }}
            >
              {innerNode}
            </div>
          </div>
        );
      }
      if (activeArchetype === 'split_luxury') {
        return (
          <div className="flex-1 w-full grid grid-cols-12 overflow-hidden min-h-0">
            <div
              className="col-span-2 flex flex-col items-center justify-between py-[4cqw]"
              style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}
            >
              <span style={{ fontFamily: serif, fontSize: `${3.6 * scaleMod}cqw`, fontWeight: 700, color: '#F1C3AF' }}>06</span>
              <span
                className="uppercase tracking-[0.28em]"
                style={{ fontFamily: sans, fontSize: `${1.5 * scaleMod}cqw`, writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: '#FAF6F0' }}
              >
                RESERVE NOW · @GVFLORAL
              </span>
              <div className="w-[4cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
            </div>
            <div className="col-span-10 flex flex-col overflow-hidden">{innerNode}</div>
          </div>
        );
      }
      return innerNode;
    }

    // 2. Dark Atmospheric Series (Slides 2–5 & 7) — Full-bleed photography vignette + frosted ivory editorial plaque
    if (DARK_COVER_ARCHETYPES.has(activeArchetype)) {
      const overlayTint =
        activeArchetype === 'red_obsession'
          ? 'linear-gradient(135deg, rgba(93,18,27,0.88) 0%, rgba(56,10,16,0.92) 100%)'
          : 'radial-gradient(circle at 50% 42%, rgba(36,9,14,0.48) 0%, rgba(36,9,14,0.88) 85%)';

      return (
        <div className="flex-1 w-full relative overflow-hidden flex flex-col p-[3.2cqw] gap-[1.5cqw]" style={{ backgroundColor: '#24090E' }}>
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={currentPlacement}
              illustration={currentIllustration}
              fallbackPhotoId={activeArchetype === 'red_obsession' ? 'red_obsession_roses' : 'macro_rosebud_awakening'}
              colors={colors}
              roundedClass="rounded-none"
            />
            <div className="absolute inset-0" style={{ background: overlayTint }} />
          </div>

          {activeArchetype === 'floating_petals' && (
            <>
              <CornerFlowerDoodle stroke="#F1C3AF" sizeCqw={7.5} className="absolute top-[1.2cqw] right-[1.8cqw] opacity-45 z-10" />
              <CornerFlowerDoodle stroke="#F1C3AF" sizeCqw={6.0} className="absolute bottom-[1.2cqw] left-[1.8cqw] opacity-40 z-10" />
            </>
          )}

          <div className="relative z-10 flex items-center justify-between shrink-0 px-[0.5cqw]">
            <span style={{ fontFamily: sans, fontSize: `${1.65 * scaleMod}cqw`, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F1C3AF', fontWeight: 700 }}>
              {activeArchetype.replace('_', ' ')} · SLIDE 0{slideId}
            </span>
            <span style={{ fontFamily: serif, fontSize: `${2.1 * scaleMod}cqw`, fontStyle: 'italic', color: '#FAF6F0' }}>
              Grace &amp; Vine Atelier
            </span>
          </div>

          <div
            className={`relative z-10 flex-1 min-h-0 flex flex-col overflow-hidden ${
              activeArchetype === 'red_obsession' ? 'border-2' : 'border rounded-sm'
            }`}
            style={{
              backgroundColor: 'rgba(253, 248, 240, 0.94)',
              borderColor: activeArchetype === 'red_obsession' ? '#F1C3AF' : colors.metallicAccent,
              boxShadow: '0 16px 38px rgba(18, 4, 8, 0.45)',
            }}
          >
            {innerNode}
          </div>
        </div>
      );
    }

    // 3. Split Luxury — Deep Accent Vertical Atelier Spine Column
    if (activeArchetype === 'split_luxury') {
      return (
        <div className="flex-1 w-full grid grid-cols-12 overflow-hidden min-h-0">
          <div
            className="col-span-2 flex flex-col items-center justify-between py-[3.5cqw] px-[1cqw]"
            style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}
          >
            <span style={{ fontFamily: serif, fontSize: `${4.0 * scaleMod}cqw`, fontWeight: 700, color: '#F1C3AF' }}>
              0{slideId}
            </span>
            <span
              className="uppercase tracking-[0.26em] whitespace-nowrap"
              style={{
                fontFamily: sans,
                fontSize: `${1.55 * scaleMod}cqw`,
                writingMode: 'vertical-rl',
                transform: 'rotate(180deg)',
                color: '#FAF6F0',
              }}
            >
              GRACE &amp; VINE FLORAL · ATELIER
            </span>
            <div className="w-[4.5cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
          </div>
          <div className="col-span-10 flex flex-col min-h-0 overflow-hidden">{innerNode}</div>
        </div>
      );
    }

    // 4. Floral Magazine — Couture Issue Masthead & Ruled Folio
    if (activeArchetype === 'floral_magazine') {
      return (
        <div className="flex-1 w-full flex flex-col overflow-hidden px-[2.4cqw] pt-[1.4cqw] pb-[0.8cqw] gap-[1.0cqw]">
          <div className="flex items-center justify-between border-y py-[0.65cqw] px-[0.8cqw] shrink-0" style={{ borderColor: colors.deepAccent }}>
            <span style={{ fontFamily: sans, fontSize: `${1.65 * scaleMod}cqw`, letterSpacing: '0.2em', fontWeight: 700, color: colors.deepAccent }}>
              VOL. II · ATELIER FEATURE
            </span>
            <span style={{ fontFamily: script, fontSize: `${2.8 * scaleMod}cqw`, color: colors.metallicAccent, lineHeight: 0.9 }}>
              Section 0{slideId}
            </span>
            <span style={{ fontFamily: sans, fontSize: `${1.65 * scaleMod}cqw`, letterSpacing: '0.16em', color: colors.inkMuted }}>
              PAGE 0{slideId} / 07
            </span>
          </div>
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{innerNode}</div>
        </div>
      );
    }

    // 5. Luxury Invitation — Double Heirloom Stationery Matte & GV Seal
    if (activeArchetype === 'luxury_invitation') {
      return (
        <div className="flex-1 w-full p-[2.6cqw] flex overflow-hidden">
          <div
            className="flex-1 w-full border p-[0.9cqw] flex overflow-hidden"
            style={{ borderColor: colors.metallicAccent, backgroundColor: colors.secondarySurface }}
          >
            <div
              className="flex-1 w-full border flex flex-col overflow-hidden relative"
              style={{ borderColor: colors.borderHairline, backgroundColor: colors.primarySurface }}
            >
              <div className="flex items-center justify-center pt-[1.1cqw] gap-[1.2cqw] shrink-0">
                <div className="w-[8cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
                <GvMonogram colors={colors} sizeCqw={4.2} />
                <div className="w-[8cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
              </div>
              <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{innerNode}</div>
            </div>
          </div>
        </div>
      );
    }

    // 6. Botanical Frame — Full-Bleed Photo Matte with Centered Ivory Inset Box
    if (activeArchetype === 'botanical_frame') {
      return (
        <div className="flex-1 w-full relative overflow-hidden flex items-center justify-center p-[3.2cqw]">
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={currentPlacement}
              illustration={currentIllustration}
              fallbackPhotoId="roses_crimson_velvet"
              colors={colors}
              roundedClass="rounded-none"
            />
            <div className="absolute inset-0" style={{ backgroundColor: `rgba(46, 14, 20, ${Math.max(0.32, scrimAlpha * 0.72)})` }} />
          </div>
          <div
            className="relative z-10 w-full h-full flex flex-col overflow-hidden"
            style={{
              backgroundColor: 'rgba(253, 248, 240, 0.95)',
              border: `1.5px solid ${colors.metallicAccent}`,
              boxShadow: '0 16px 36px rgba(46, 14, 20, 0.25)',
            }}
          >
            {innerNode}
          </div>
        </div>
      );
    }

    // 7. Atelier Arch — Curved Top Tuscan Architectural Border
    if (activeArchetype === 'atelier_arch') {
      return (
        <div className="flex-1 w-full p-[2.4cqw] flex overflow-hidden">
          <div
            className="flex-1 w-full flex flex-col overflow-hidden pt-[2.2cqw]"
            style={{
              backgroundColor: colors.secondarySurface,
              border: `1.5px solid ${colors.metallicAccent}`,
              borderRadius: '24cqw 24cqw 1cqw 1cqw',
            }}
          >
            {innerNode}
          </div>
        </div>
      );
    }

    // 8. Sculptural Bloom — Elevated Depth Plaque over Terracotta Offset Shadow
    if (activeArchetype === 'sculptural_bloom') {
      return (
        <div className="flex-1 w-full p-[3.2cqw] flex relative overflow-hidden">
          <div
            className="absolute inset-[3.2cqw] translate-x-[1.6cqw] translate-y-[1.6cqw] rounded-sm"
            style={{ backgroundColor: colors.terracotta, opacity: 0.28 }}
          />
          <div
            className="relative z-10 flex-1 w-full border flex flex-col overflow-hidden"
            style={{
              backgroundColor: '#FFFDF9',
              borderColor: colors.metallicAccent,
              boxShadow: '0 12px 28px rgba(46, 14, 20, 0.14)',
            }}
          >
            {innerNode}
          </div>
        </div>
      );
    }

    // 9. Art Direction — Museum Plate Brackets & Monospace Index
    if (activeArchetype === 'art_direction') {
      return (
        <div className="flex-1 w-full p-[2.8cqw] flex flex-col overflow-hidden relative" style={{ backgroundColor: colors.secondarySurface }}>
          <div className="flex items-center justify-between px-[1cqw] pb-[0.8cqw] shrink-0">
            <span className="font-mono font-bold" style={{ fontSize: `${1.85 * scaleMod}cqw`, color: colors.deepAccent }}>
              PLATE N° 0{slideId} / 07
            </span>
            <span className="font-mono uppercase" style={{ fontSize: `${1.55 * scaleMod}cqw`, color: colors.inkMuted }}>
              ART DIRECTION ARCHIVE
            </span>
          </div>
          <div
            className="flex-1 min-h-0 border flex flex-col overflow-hidden"
            style={{ backgroundColor: colors.primarySurface, borderColor: colors.deepAccent }}
          >
            {innerNode}
          </div>
        </div>
      );
    }

    // 10. Typography Overload — Heavy Bold Editorial Masthead Bar
    if (activeArchetype === 'typography_overload') {
      return (
        <div className="flex-1 w-full flex flex-col overflow-hidden">
          <div
            className="px-[4.5cqw] py-[0.8cqw] flex items-center justify-between shrink-0"
            style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}
          >
            <span style={{ fontFamily: serif, fontSize: `${2.1 * scaleMod}cqw`, fontWeight: 700, letterSpacing: '0.14em' }}>
              GRACE &amp; VINE · EDITION {slideId}
            </span>
            <span style={{ fontFamily: sans, fontSize: `${1.6 * scaleMod}cqw`, letterSpacing: '0.14em', color: '#F1C3AF' }}>
              PREORDER STUDIO
            </span>
          </div>
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{innerNode}</div>
        </div>
      );
    }

    // 11. Split Gallery / Grand Bouquet / Modern Botanical / Asymmetric Bloom / Minimal Broadsheet / Minimal Statement
    if (activeArchetype === 'minimal_broadsheet' || activeArchetype === 'minimal_statement') {
      return (
        <div className="flex-1 w-full px-[2.4cqw] py-[1.4cqw] flex flex-col overflow-hidden">
          <div
            className="flex items-center justify-between border-b pb-[0.6cqw] mb-[0.6cqw] shrink-0"
            style={{ borderColor: colors.deepAccent }}
          >
            <span style={{ fontFamily: sans, fontSize: `${1.55 * scaleMod}cqw`, letterSpacing: '0.22em', fontWeight: 700, color: colors.deepAccent }}>
              {activeArchetype === 'minimal_broadsheet' ? 'ATELIER BROADSHEET' : 'STUDIO FOLIO'} · 0{slideId}
            </span>
            <span style={{ fontFamily: serif, fontSize: `${1.85 * scaleMod}cqw`, fontStyle: 'italic', color: colors.inkMuted }}>
              Grace &amp; Vine Floral
            </span>
          </div>
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{innerNode}</div>
        </div>
      );
    }

    if (activeArchetype === 'split_gallery' || activeArchetype === 'grand_bouquet' || activeArchetype === 'modern_botanical' || activeArchetype === 'asymmetric_bloom') {
      return (
        <div className="flex-1 w-full p-[2.2cqw] flex overflow-hidden" style={{ backgroundColor: colors.secondarySurface }}>
          <div
            className="flex-1 w-full border rounded-sm flex flex-col overflow-hidden"
            style={{ backgroundColor: colors.primarySurface, borderColor: colors.metallicAccent }}
          >
            {innerNode}
          </div>
        </div>
      );
    }

    return innerNode;
  };

  const renderSlideBody = () => {
    const masterValentineId = resolveMasterValentineArchetypeId(activeArchetype);
    const secondarySlidePhoto =
      preferences.slidePhotos?.[slideId === 6 ? 1 : slideId + 1] || currentPlacement;

    if (data.isValentinesCampaign !== false) {
      return renderValentineMasterSlide({
        slideId,
        designId: masterValentineId,
        data,
        preferences,
        colors,
        headingFont: serif,
        bodyFont: sans,
        scriptFont: script,
        headingStyle,
        bodyWeight,
        contentScale: isSquare ? 0.85 : isStory ? 1.03 : 0.99,
        scaleMod,
        scrimAlpha,
        placement: currentPlacement,
        secondaryPlacement: secondarySlidePhoto,
        illustration: currentIllustration,
        renderNumberBadge,
      });
    }

    let rawBody: React.ReactNode = null;
    switch (slideId) {
      case 1:
        rawBody = renderSlide1();
        break;
      case 2:
        rawBody = renderSlide2();
        break;
      case 3:
        rawBody = renderSlide3();
        break;
      case 4:
        rawBody = renderSlide4();
        break;
      case 5:
        rawBody = renderSlide5();
        break;
      case 6:
        rawBody = renderSlide6();
        break;
      case 7:
        rawBody = renderSlide7Disclaimer();
        break;
      default:
        rawBody = null;
    }
    return wrapSlideWithArchetypeDesign(rawBody);
  };

  const aspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : aspectRatio === '1:1'
      ? 'aspect-square'
      : 'aspect-[4/5]';

  const exportWidthPx = aspectRatio === '9:16' ? 2160 : aspectRatio === '1:1' ? 2400 : 2160;
  const exportHeightPx = aspectRatio === '9:16' ? 3840 : aspectRatio === '1:1' ? 2400 : 2700;

  const isDarkPhotoBottom =
    data.isValentinesCampaign !== false
      ? isValentineSlideDarkSurface(activeArchetype, slideId)
      : false;

  const logoPlacement = preferences.logoPlacement ?? 'cover_only';
  const shouldShowTopLogo =
    logoPlacement === 'all_slides' ||
    (logoPlacement === 'cover_only' && slideId === 1) ||
    (logoPlacement === 'cover_and_closing' && (slideId === 1 || slideId === 6));
  const usesRichEmbeddedHeader = false;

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

  const handleResizePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    layer: CanvasMediaLayer
  ) => {
    if (isHighRes || layer.locked || !onResizeLayer || !stageBodyRef.current) return;
    e.stopPropagation();
    e.preventDefault();
    onSelectLayer?.(layer.id);

    const rect = stageBodyRef.current.getBoundingClientRect();
    const startX = e.clientX;
    const origWidthPct = layer.widthPct;

    const handleMove = (mv: PointerEvent) => {
      const dxPct = ((mv.clientX - startX) / Math.max(1, rect.width)) * 100 * 1.4;
      const nextWidth = Math.max(15, Math.min(115, Math.round(origWidthPct + dxPct)));
      onResizeLayer(layer.id, nextWidth);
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

        {/* Interactive Corner Resize Handle on Selected Layer */}
        {isSelected && !layer.locked && onResizeLayer && (
          <button
            type="button"
            title="Drag to resize layer"
            data-resize-handle="true"
            onPointerDown={(e) => handleResizePointerDown(e, layer)}
            className="absolute -right-2 -bottom-2 w-4 h-4 rounded-full bg-[#FAF6F0] border-2 border-[#5D1F28] shadow cursor-nwse-resize"
          />
        )}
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
      onClick={(e) => {
        if (isHighRes) return;
        const target = e.target as HTMLElement;
        if (target.closest('[data-layer-id]')) return;
        if (selectedLayerId && onClearSelection) {
          onClearSelection();
        } else if (
          onFocusTextArea &&
          target.closest('h1, h2, h3, p, span')
        ) {
          onFocusTextArea(slideId);
        }
      }}
    >
      {/* Top Master Logo Header Band (Never overlaps cover text or photography) */}
      {shouldShowTopLogo && (
        <BrandHeader
          brandAssets={{
            ...brandAssets,
            masterLogoUrl: resolveSlideLogoUrl(slideId, brandAssets, preferences.slideLogos),
          }}
          colors={colors}
          logoHeightCqw={preferences.logoHeightCqw}
          bandColor={colors.primarySurface}
          onRequestUploadLogo={onRequestUploadLogo}
        />
      )}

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
