import React from 'react';
import {
  BrandColors,
  IllustrationPlacement,
  LayoutArchetypeId,
  PhotoPlacement,
  RoseMenuTier,
  Slide1Data,
  StylePreferences,
} from '../types';
import { getFloralPhoto } from '../data/floralPhotos';
import { getLargeFloralArtwork, resolveVectorId } from '../data/floralArtwork';
import { vectorFloralToDataUrl } from '../data/vectorFloralArt';
import { FloralIllustrationGraphic } from '../data/floralIllustrations';
import { GvMonogram } from './BrandIdentity';
import {
  AirmailPostcardHero,
  buildScallopedStampPath,
  CrimsonVelvetMatBackdrop,
  EmbossedWaxSeal,
  GinghamAirmailBackdrop,
  RibbonRosetteHeroFrame,
  StripedPostageBackdrop,
  ValentineHeartLocketHero,
  VelvetAtelierBackdrop,
  VelvetCoutureArchHero,
} from './SlideLayoutDecorations';

interface FloralPhotoFrameProps {
  placement?: PhotoPlacement;
  illustration?: IllustrationPlacement;
  fallbackPhotoId?: string;
  colors: BrandColors;
  className?: string;
  roundedClass?: string;
  borderColor?: string;
}

export const LargeArtworkImg: React.FC<{
  artworkId: string;
  customDataUrl?: string;
  colors?: BrandColors;
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
}> = ({ artworkId, customDataUrl, colors, className = 'w-full h-full object-contain', style, alt }) => {
  const asset = React.useMemo(() => getLargeFloralArtwork(artworkId), [artworkId]);
  const isPaintedSource = !customDataUrl && asset?.sourceType === 'painted_png' && Boolean(asset.rawSrc);

  const syncVectorUrl = React.useMemo(() => {
    if (customDataUrl || !asset || isPaintedSource) return '';
    return vectorFloralToDataUrl(resolveVectorId(asset.id), colors, false);
  }, [asset, customDataUrl, colors, isPaintedSource]);

  const rawRasterUrl = customDataUrl || (isPaintedSource ? asset?.rawSrc || '' : '');
  const [resolvedRasterUrl, setResolvedRasterUrl] = React.useState<string>(() => rawRasterUrl);

  React.useEffect(() => {
    let active = true;
    if (!rawRasterUrl) {
      setResolvedRasterUrl('');
      return;
    }
    setResolvedRasterUrl(rawRasterUrl);
    import('../utils/artworkCutout').then(({ processIsolatedArtworkToTransparentPng }) => {
      processIsolatedArtworkToTransparentPng(
        rawRasterUrl,
        asset?.edgeCutoutTolerance ?? 34,
        true
      ).then((url) => {
        if (active && url) setResolvedRasterUrl(url);
      });
    });
    return () => {
      active = false;
    };
  }, [asset, rawRasterUrl]);

  const finalSrc = rawRasterUrl ? resolvedRasterUrl : syncVectorUrl || asset?.rawSrc || '';

  if (!finalSrc) return null;
  return (
    <img
      src={finalSrc}
      alt={alt || asset?.title || 'Editorial botanical artwork'}
      referrerPolicy="no-referrer"
      className={className}
      style={style}
    />
  );
};

export const FloralMediaFrame: React.FC<FloralPhotoFrameProps> = ({
  placement,
  illustration,
  fallbackPhotoId = 'roses_crimson_velvet',
  colors,
  className = '',
  roundedClass = 'rounded-sm',
  borderColor,
}) => {
  const [hasError, setHasError] = React.useState(false);

  const [attemptFallback, setAttemptFallback] = React.useState(false);

  const isIllustrationOnly =
    illustration?.mode === 'illustration_only' &&
    illustration?.illustrationId &&
    illustration.illustrationId !== 'none';

  if (isIllustrationOnly) {
    const largeArt = getLargeFloralArtwork(illustration.illustrationId);
    return (
      <div
        className={`w-full h-full relative overflow-hidden flex items-center justify-center ${roundedClass} ${className}`}
        style={{
          backgroundColor: colors.secondarySurface,
          border: borderColor ? `1px solid ${borderColor}` : undefined,
        }}
      >
        <div
          className="flex items-center justify-center"
          style={{
            width: `${Math.min(96, 84 * (illustration.scale || 1))}%`,
            height: `${Math.min(96, 84 * (illustration.scale || 1))}%`,
            opacity: (illustration.opacity ?? 95) / 100,
          }}
        >
          {largeArt ? (
            <LargeArtworkImg
              artworkId={largeArt.id}
              colors={colors}
              className="w-full h-full object-contain drop-shadow-sm"
            />
          ) : (
            <FloralIllustrationGraphic
              id={illustration.illustrationId as any}
              tone={illustration.tone || 'crimson'}
            />
          )}
        </div>
      </div>
    );
  }

  const libraryPhoto = getFloralPhoto(
    placement?.photoId && placement.photoId !== 'custom'
      ? placement.photoId
      : fallbackPhotoId,
    colors
  );

  const rawSrc =
    placement?.photoId === 'custom' && placement.customDataUrl
      ? placement.customDataUrl
      : libraryPhoto.src;

  React.useEffect(() => {
    setHasError(false);
    setAttemptFallback(false);
  }, [rawSrc]);

  const activeSrc = React.useMemo(() => {
    if (!attemptFallback) return rawSrc;
    if (rawSrc && typeof rawSrc === 'string' && !rawSrc.startsWith('data:')) {
      const parts = rawSrc.split('/');
      const lastPart = parts[parts.length - 1]?.split('?')[0];
      if (lastPart) return `/assets/images/${lastPart}`;
    }
    return rawSrc;
  }, [rawSrc, attemptFallback]);

  const scale = placement?.scale ?? 1;
  const posX = placement?.posX ?? 50;
  const posY = placement?.posY ?? 50;

  return (
    <div
      className={`w-full h-full overflow-hidden relative ${roundedClass} ${className}`}
      style={{
        border: borderColor ? `1px solid ${borderColor}` : undefined,
        backgroundColor: colors.secondarySurface,
      }}
    >
      {hasError || !activeSrc ? (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-4 text-center"
          style={{
            background: `linear-gradient(135deg, ${colors.secondarySurface} 0%, ${colors.mutedAccent} 100%)`,
          }}
        >
          <span
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '2.8cqw',
              color: colors.deepAccent,
              fontWeight: 600,
            }}
          >
            Grace &amp; Vine Floral
          </span>
        </div>
      ) : (
        <img
          src={activeSrc}
          alt={libraryPhoto.alt}
          referrerPolicy="no-referrer"
          onError={() => {
            if (!attemptFallback && typeof rawSrc === 'string' && !rawSrc.startsWith('data:')) {
              setAttemptFallback(true);
            } else {
              setHasError(true);
            }
          }}
          className="w-full h-full object-cover block"
          style={{
            objectPosition: `${posX}% ${posY}%`,
            transform: `scale(${scale})`,
            transformOrigin: `${posX}% ${posY}%`,
          }}
        />
      )}
    </div>
  );
};

export interface CoverCompositionProps {
  s1: Slide1Data;
  preferences: StylePreferences;
  colors: BrandColors;
  headingFont: string;
  bodyFont: string;
  scriptFont: string;
  scaleMod: number;
  scrimAlpha: number;
  placement?: PhotoPlacement;
  illustration?: IllustrationPlacement;
  archetypeOverride?: LayoutArchetypeId;
  roseTiers?: RoseMenuTier[];
}

const DEFAULT_VALENTINE_TIERS: Array<{ id: string; stemCount: string; colorRule?: string; price: string }> = [
  { id: 't25', stemCount: '25 Roses', colorRule: 'Custom colour option', price: '' },
  { id: 't50', stemCount: '50 Roses', colorRule: 'Complimentary ribbon', price: '' },
  { id: 't75', stemCount: '75 Roses', colorRule: 'Complimentary ribbon', price: '' },
  { id: 't100', stemCount: '100 Roses', colorRule: 'Complimentary ribbon', price: '' },
  { id: 't125', stemCount: '125 Roses', colorRule: 'Complimentary ribbon', price: '' },
  { id: 't150', stemCount: '150 Roses', colorRule: 'Grand atelier wrap', price: '' },
  { id: 't175', stemCount: '175 Roses', colorRule: 'Grand atelier wrap', price: '' },
  { id: 't200', stemCount: '200 Roses', colorRule: 'Grand showcase dome', price: '' },
];

export const CoverCompositionRenderer: React.FC<CoverCompositionProps> = ({
  s1,
  preferences,
  colors,
  headingFont,
  bodyFont,
  scriptFont,
  scaleMod,
  scrimAlpha,
  placement,
  illustration,
  archetypeOverride,
  roseTiers,
}) => {
  const archetype = archetypeOverride || preferences.slideLayouts?.[1] || preferences.layoutArchetype || 'editorial_luxury';
  const coverPriceTiers =
    roseTiers && roseTiers.length > 0
      ? roseTiers.slice(0, 4).map((t) => ({ id: t.id, stemCount: t.stemCount, colorRule: t.colorRule, price: t.price?.trim() || '—' }))
      : DEFAULT_VALENTINE_TIERS.slice(0, 4).map((t) => ({ ...t, price: '—' }));
  const headingWeight = preferences.headingWeight || 600;
  const bodyWeight = preferences.bodyWeight || 400;
  const headingStyle: React.CSSProperties = {
    fontFamily: headingFont,
    fontWeight: headingWeight,
    fontStyle: preferences.headingItalic ? 'italic' : 'normal',
    textTransform: preferences.headingUppercase ? 'uppercase' : 'none',
    letterSpacing: `${preferences.letterSpacingEm ?? 0.01}em`,
    lineHeight: Math.max(1.04, preferences.lineHeight ?? 1.04),
  };
  const bodyStyle: React.CSSProperties = {
    fontFamily: bodyFont,
    fontWeight: bodyWeight,
  };

  const fsDisplay = `${8.8 * scaleMod}cqw`;
  const fsSub = `${2.55 * scaleMod}cqw`;
  const fsMicro = `${1.95 * scaleMod}cqw`;

  switch (archetype) {
    // 0H. FRENCH BOOK FLIP FOLIO '27 — Luxury Open Hardcover Art Book Spread with Center Spine Gutter & Gold Leaf Edges
    case 'valentine_book_flip_folio': {
      const deep = colors.deepAccent || '#4B1222';
      const gold = colors.metallicAccent || '#BD9460';
      const headlineStr = (s1.headline || "Valentine's").trim();
      const rawSub = (s1.subHeadline || 'Preorder Folio').trim();

      return (
        <div
          className="flex-1 w-full flex flex-col min-h-0 relative overflow-hidden select-none"
          style={{
            backgroundColor: '#EBE1D3',
            padding: '1.2cqw',
          }}
        >
          {/* Hardcover Outer Book Board & Gilded Foil Page Rim */}
          <div
            className="flex-1 w-full grid grid-cols-12 min-h-0 relative overflow-hidden rounded-xs border"
            style={{
              backgroundColor: '#F7EFE4',
              borderColor: gold,
              boxShadow:
                '0 20px 42px rgba(22, 6, 10, 0.28), inset 0 0 0 1px rgba(255,255,255,0.7)',
            }}
          >
            {/* LEFT PAGE: Preorder Ledger & Folio Notes */}
            <div
              className="col-span-6 relative flex flex-col justify-between pt-[3.0cqw] px-[2.6cqw] pb-[2.4cqw] border-r overflow-hidden"
              style={{
                backgroundColor: '#FAF5ED',
                borderColor: 'rgba(189, 148, 96, 0.55)',
                boxShadow: 'inset -20px 0 28px -12px rgba(0, 0, 0, 0.14)',
              }}
            >
              {/* Bookmark tab removed to ensure zero text overlap */}

              {/* Masthead & Headline */}
              <div className="flex flex-col gap-[0.3cqw] relative z-10">
                <div
                  className="flex items-center justify-between border-b pb-[0.3cqw]"
                  style={{ borderColor: 'rgba(189, 148, 96, 0.45)' }}
                >
                  <span
                    style={{
                      ...bodyStyle,
                      fontSize: `${1.32 * scaleMod}cqw`,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: gold,
                      fontWeight: 700,
                    }}
                  >
                    {s1.eyebrow || 'GRACE & VINE · FOLIO ’27'}
                  </span>
                  <span
                    style={{
                      ...bodyStyle,
                      fontSize: `${1.28 * scaleMod}cqw`,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: deep,
                      fontWeight: 700,
                    }}
                  >
                    N° 01/27
                  </span>
                </div>

                <h1
                  className="text-balance mt-[0.25cqw]"
                  style={{
                    ...headingStyle,
                    fontSize: `${4.95 * scaleMod}cqw`,
                    lineHeight: 0.94,
                    color: deep,
                  }}
                >
                  {headlineStr}
                </h1>

                {rawSub && (
                  <span
                    style={{
                      fontFamily: scriptFont,
                      fontSize: `${3.45 * scaleMod}cqw`,
                      lineHeight: 0.9,
                      color: colors.terracotta || '#A43946',
                    }}
                  >
                    {rawSub}
                  </span>
                )}

                <div
                  className="mt-[0.2cqw] px-[1.0cqw] py-[0.28cqw] border self-start"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                    borderColor: gold,
                  }}
                >
                  <span
                    style={{
                      ...bodyStyle,
                      fontSize: `${1.3 * scaleMod}cqw`,
                      fontWeight: 700,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                      color: deep,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {s1.preOrderStart || 'Preorders: Jan 3–31, 2027'}
                  </span>
                </div>
              </div>

              {/* Preorder Menu Ledger Table (Live 5 Written Arrangements) */}
              <div
                className="my-[0.65cqw] px-[1.3cqw] py-[0.85cqw] border relative z-10 flex flex-col gap-[0.38cqw]"
                style={{
                  backgroundColor: '#FFFDF9',
                  borderColor: gold,
                  boxShadow: '0 8px 20px rgba(22, 6, 10, 0.08)',
                }}
              >
                <div
                  className="flex items-center justify-between border-b pb-[0.24cqw]"
                  style={{ borderColor: 'rgba(189, 148, 96, 0.35)' }}
                >
                  <span
                    style={{
                      ...bodyStyle,
                      fontSize: `${1.28 * scaleMod}cqw`,
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      color: deep,
                      textTransform: 'uppercase',
                    }}
                  >
                    ARRANGEMENTS
                  </span>
                  <span
                    style={{
                      ...bodyStyle,
                      fontSize: `${1.28 * scaleMod}cqw`,
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      color: deep,
                      textTransform: 'uppercase',
                    }}
                  >
                    PREORDER PRICE
                  </span>
                </div>

                {coverPriceTiers.map((tier, idx) => (
                  <div
                    key={tier.id || idx}
                    className="flex items-center justify-between py-[0.18cqw] border-b last:border-b-0"
                    style={{ borderColor: 'rgba(189, 148, 96, 0.2)' }}
                  >
                    <div className="min-w-0 pr-[0.6cqw]">
                      <span
                        className="block leading-tight"
                        style={{
                          ...headingStyle,
                          fontSize: `${2.12 * scaleMod}cqw`,
                          fontWeight: 600,
                          color: deep,
                        }}
                      >
                        {tier.stemCount}
                      </span>
                      {tier.colorRule && (
                        <span
                          className="block truncate leading-tight"
                          style={{
                            ...bodyStyle,
                            fontSize: `${1.12 * scaleMod}cqw`,
                            color: '#6E454A',
                          }}
                        >
                          {tier.colorRule}
                        </span>
                      )}
                    </div>
                    <span
                      className="shrink-0"
                      style={{
                        ...headingStyle,
                        fontSize: `${2.3 * scaleMod}cqw`,
                        fontWeight: 700,
                        color: colors.terracotta || '#9E2A36',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {tier.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Page Left Footer */}
              <div
                className="flex items-center justify-between pt-[0.3cqw] border-t relative z-10"
                style={{ borderColor: 'rgba(189, 148, 96, 0.35)' }}
              >
                <span
                  style={{
                    fontFamily: scriptFont,
                    fontSize: `${2.2 * scaleMod}cqw`,
                    color: colors.terracotta || '#9E2A36',
                  }}
                >
                  Rooted in Grace
                </span>
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.25 * scaleMod}cqw`,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#7D4850',
                    fontWeight: 700,
                  }}
                >
                  PAGE 01 · RESERVE FOLIO
                </span>
              </div>
            </div>

            {/* Center Spine Crease & Shadow Gutter */}
            <div
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3.4cqw] pointer-events-none z-30"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.02) 46%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.02) 54%, rgba(0,0,0,0.18) 100%)',
              }}
            />

            {/* RIGHT PAGE: Tipped-In Real Bouquet Plate with Corner Brackets */}
            <div
              className="col-span-6 relative flex flex-col justify-between p-[2.8cqw] overflow-hidden"
              style={{
                backgroundColor: '#FAF5ED',
                boxShadow: 'inset 20px 0 28px -12px rgba(0, 0, 0, 0.14)',
              }}
            >
              {/* Top Page Header */}
              <div
                className="flex items-center justify-between border-b pb-[0.3cqw] mb-[0.6cqw]"
                style={{ borderColor: 'rgba(189, 148, 96, 0.45)' }}
              >
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.32 * scaleMod}cqw`,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: gold,
                    fontWeight: 700,
                  }}
                >
                  BOTANICAL PLATE
                </span>
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.32 * scaleMod}cqw`,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: deep,
                    fontWeight: 700,
                  }}
                >
                  02 / 14
                </span>
              </div>

              {/* Tipped-in Floral Photo Card with 4 Gold Corner Photo Mounts */}
              <div
                className="flex-1 min-h-0 w-full relative p-[0.6cqw] shadow-xl border overflow-hidden my-[0.2cqw]"
                style={{
                  backgroundColor: '#FFFDF9',
                  borderColor: gold,
                }}
              >
                {/* 4 Antique Gold Filigree Corner Mounting Tabs */}
                <div
                  className="absolute top-0 left-0 w-[2.2cqw] h-[2.2cqw] border-t-2 border-l-2 z-20 pointer-events-none"
                  style={{ borderColor: gold }}
                />
                <div
                  className="absolute top-0 right-0 w-[2.2cqw] h-[2.2cqw] border-t-2 border-r-2 z-20 pointer-events-none"
                  style={{ borderColor: gold }}
                />
                <div
                  className="absolute bottom-0 left-0 w-[2.2cqw] h-[2.2cqw] border-b-2 border-l-2 z-20 pointer-events-none"
                  style={{ borderColor: gold }}
                />
                <div
                  className="absolute bottom-0 right-0 w-[2.2cqw] h-[2.2cqw] border-b-2 border-r-2 z-20 pointer-events-none"
                  style={{ borderColor: gold }}
                />

                <FloralMediaFrame
                  placement={placement}
                  illustration={illustration}
                  fallbackPhotoId="all_rose_4bouquet_special"
                  colors={colors}
                  roundedClass="rounded-none"
                />

                {/* Stamped Wax Seal in bottom corner */}
                <div className="absolute bottom-[1.0cqw] right-[1.0cqw] z-30 drop-shadow-lg">
                  <EmbossedWaxSeal colors={colors} sizeCqw={6.2 * scaleMod} label="02·14" />
                </div>
              </div>

              {/* Page Right Footer */}
              <div
                className="flex items-center justify-between pt-[0.4cqw] border-t mt-[0.6cqw]"
                style={{ borderColor: 'rgba(189, 148, 96, 0.35)' }}
              >
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.25 * scaleMod}cqw`,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#7D4850',
                    fontWeight: 700,
                  }}
                >
                  HAND-TIED STUDIO BOUQUETS
                </span>
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.25 * scaleMod}cqw`,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#7D4850',
                    fontWeight: 700,
                  }}
                >
                  PAGE 02
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 0E. VELVET ATELIER & GOLD FOIL '27 — Rich jewel velvet silk stripes, satin-bow floral arch cameo flanked by real bouquets & scalloped champagne preorder ledger
    case 'valentine_couture_atelier': {
      const deep = colors.deepAccent || '#5E0E18';
      const gold = colors.metallicAccent || '#C9A25D';
      const creamInk = '#FBF5EC';
      const blushInk = '#FBE6E9';
      const rawHeadline = (s1.headline || "Valentine's").trim();
      const rawSubHeadline = (s1.subHeadline || 'Reserve Menu').trim();
      const headScale = rawHeadline.length > 16 ? 0.78 : rawHeadline.length > 11 ? 0.88 : 1;
      const bottomPlaqueStampPath = buildScallopedStampPath(800, 260, 6, 22, 7);

      return (
        <div
          className="flex-1 w-full relative overflow-hidden flex flex-col justify-between px-[3.6cqw] pt-[1.8cqw] pb-[1.6cqw]"
          style={{ backgroundColor: deep }}
        >
          <VelvetAtelierBackdrop colors={colors} showCornerFlowers={true} />

          {/* Top Editorial Gold-Ruled Masthead */}
          <div className="relative z-20 flex flex-col gap-[0.3cqw] shrink-0">
            <div
              className="flex items-center justify-between gap-[1.2cqw] pb-[0.42cqw] border-b"
              style={{ borderColor: 'rgba(201, 162, 93, 0.55)' }}
            >
              <span
                style={{
                  ...bodyStyle,
                  fontSize: `${1.76 * scaleMod}cqw`,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: gold,
                  fontWeight: 700,
                }}
              >
                {s1.eyebrow || 'GRACE & VINE FLORAL · COUTURE ATELIER ’27'}
              </span>
              <span
                className="shrink-0 px-[1.2cqw] py-[0.22cqw] border"
                style={{
                  ...bodyStyle,
                  fontSize: `${1.62 * scaleMod}cqw`,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: creamInk,
                  borderColor: gold,
                  backgroundColor: 'rgba(20, 4, 8, 0.45)',
                  fontWeight: 700,
                }}
              >
                FEB 14 · ’27
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-[1.2cqw] pt-[0.15cqw]">
              <h1
                className="text-balance min-w-0"
                style={{
                  ...headingStyle,
                  fontSize: `${7.4 * scaleMod * headScale}cqw`,
                  lineHeight: 0.94,
                  color: creamInk,
                  textShadow: '0 4px 18px rgba(12, 2, 5, 0.58)',
                }}
              >
                {rawHeadline}
              </h1>
              {rawSubHeadline && (
                <span
                  className="text-right shrink-0"
                  style={{
                    fontFamily: scriptFont,
                    fontSize: `${4.6 * scaleMod}cqw`,
                    lineHeight: 0.9,
                    color: blushInk,
                    textShadow: '0 3px 14px rgba(12, 2, 5, 0.48)',
                  }}
                >
                  {rawSubHeadline}
                </span>
              )}
            </div>
          </div>

          {/* Center Couture Cameo Arch + Angled Real Rose Bouquets */}
          <div className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center my-[0.2cqw]">
            <VelvetCoutureArchHero
              colors={colors}
              placement={placement}
              leftPhotoId="roses_blush_pink"
              rightPhotoId="grand_hundred_bouquet"
            />
          </div>

          {/* Bottom Scalloped Champagne-Vellum 4-Tier Preorder Menu Plaque */}
          <div className="relative z-20 shrink-0 w-full">
            <svg
              viewBox="0 0 800 260"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full drop-shadow-2xl pointer-events-none"
              aria-hidden="true"
            >
              <path d={bottomPlaqueStampPath} fill="#FBF5EC" />
              <rect x="18" y="18" width="764" height="224" fill="none" stroke={gold} strokeWidth="2.0" strokeOpacity="0.88" />
              <rect x="24" y="24" width="752" height="212" fill="none" stroke={deep} strokeWidth="0.8" strokeOpacity="0.26" strokeDasharray="4 4" />
            </svg>

            <div className="relative z-10 px-[3.0cqw] py-[1.65cqw] flex flex-col gap-[0.8cqw]">
              <div
                className="flex items-center justify-between gap-[1.2cqw] flex-wrap border-b pb-[0.5cqw]"
                style={{ borderColor: 'rgba(94, 14, 24, 0.2)' }}
              >
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${2.05 * scaleMod}cqw`,
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: deep,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {s1.preOrderStart || 'Preorders: Jan 3–31, 2027'}
                </span>
                <span
                  className="px-[1.5cqw] py-[0.32cqw] rounded-xs border"
                  style={{
                    backgroundColor: deep,
                    borderColor: gold,
                    color: creamInk,
                    ...bodyStyle,
                    fontSize: `${1.72 * scaleMod}cqw`,
                    fontWeight: 700,
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                  }}
                >
                  {s1.ctaText || 'Reserve Jan 3–31'}
                </span>
              </div>

              <div
                className={`grid ${
                  coverPriceTiers.length >= 5
                    ? 'grid-cols-5'
                    : coverPriceTiers.length === 3
                    ? 'grid-cols-3'
                    : 'grid-cols-4'
                } gap-[0.65cqw]`}
              >
                {coverPriceTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="flex flex-col items-center justify-center text-center py-[0.5cqw] px-[0.35cqw] border rounded-xs"
                    style={{
                      backgroundColor: '#FFFDF9',
                      borderColor: gold,
                      boxShadow: `inset 0 0 0 1px rgba(94, 14, 24, 0.14)`,
                    }}
                  >
                    <span
                      style={{
                        ...bodyStyle,
                        fontSize: `${(coverPriceTiers.length >= 5 ? 1.32 : 1.6) * scaleMod}cqw`,
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        color: colors.inkPrimary,
                        fontVariantNumeric: 'tabular-nums',
                        lineHeight: 1.15,
                      }}
                    >
                      {tier.stemCount}
                    </span>
                    <span
                      style={{
                        ...headingStyle,
                        fontSize: `${(coverPriceTiers.length >= 5 ? 2.45 : 3.0) * scaleMod}cqw`,
                        fontWeight: 700,
                        fontStyle: 'italic',
                        color: deep,
                        fontVariantNumeric: 'tabular-nums',
                        lineHeight: 1.05,
                        marginTop: '0.12cqw',
                      }}
                    >
                      {tier.price}
                    </span>
                  </div>
                ))}
              </div>

              {s1.subheading && (
                <p
                  className="text-center"
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.78 * scaleMod}cqw`,
                    lineHeight: 1.28,
                    fontWeight: 600,
                    color: colors.inkPrimary,
                  }}
                >
                  {s1.subheading}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }

    // 0F. BORDEAUX RIBBON & FOLIO '27 — Asymmetric architectural split pairing deep jewel editorial menu panel + arched rose gallery & tilted stamp photo
    case 'valentine_maison_editorial': {
      const deep = colors.deepAccent || '#4B1222';
      const gold = colors.metallicAccent || '#BD9460';
      const cream = '#FCF6F1';
      const blush = colors.mutedAccent || '#EAC8CE';
      const stampPhoto = getFloralPhoto('roses_crimson_velvet', colors).src;
      const headlineStr = (s1.headline || "VALENTINE'S").trim();
      const headScale = headlineStr.length > 14 ? 0.78 : headlineStr.length > 10 ? 0.88 : 1;

      return (
        <div
          className="flex-1 w-full grid grid-cols-12 overflow-hidden relative"
          style={{ backgroundColor: cream }}
        >
          {/* Left Deep Bordeaux Velvet Editorial & Preorder Menu Column */}
          <div
            className="col-span-6 flex flex-col justify-between p-[2.6cqw] relative overflow-hidden border-r-2"
            style={{
              backgroundColor: deep,
              borderColor: gold,
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08) 0%, rgba(16,3,8,0.45) 100%)',
            }}
          >
            <div className="flex flex-col gap-[0.65cqw] relative z-10">
              <div className="flex items-center justify-between gap-[0.6cqw] border-b pb-[0.45cqw]" style={{ borderColor: 'rgba(189,148,96,0.45)' }}>
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.52 * scaleMod}cqw`,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: gold,
                    fontWeight: 700,
                  }}
                >
                  {s1.eyebrow || 'MAISON EDITION · ’27'}
                </span>
              </div>

              <h1
                className="text-balance mt-[0.3cqw]"
                style={{
                  ...headingStyle,
                  fontSize: `${5.2 * scaleMod * headScale}cqw`,
                  lineHeight: 0.94,
                  color: cream,
                }}
              >
                {headlineStr}
              </h1>

              {s1.subHeadline && (
                <span
                  style={{
                    fontFamily: scriptFont,
                    fontSize: `${3.65 * scaleMod}cqw`,
                    lineHeight: 0.9,
                    color: blush,
                  }}
                >
                  {s1.subHeadline}
                </span>
              )}

              <div
                className="mt-[0.3cqw] px-[1.1cqw] py-[0.38cqw] border self-start"
                style={{
                  backgroundColor: 'rgba(252, 246, 241, 0.1)',
                  borderColor: gold,
                }}
              >
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.62 * scaleMod}cqw`,
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: cream,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {s1.preOrderStart || 'Preorders: Jan 3–31, 2027'}
                </span>
              </div>
            </div>

            {/* Center Gold-Ruled 4-Tier Preorder Menu */}
            <div
              className="my-[1.0cqw] px-[1.5cqw] py-[1.2cqw] border relative z-10 flex flex-col gap-[0.65cqw]"
              style={{
                backgroundColor: 'rgba(252, 246, 241, 0.97)',
                borderColor: gold,
                boxShadow: '0 12px 28px rgba(15, 3, 6, 0.42)',
              }}
            >
              <div className="flex items-center justify-between border-b pb-[0.35cqw]" style={{ borderColor: 'rgba(75, 18, 34, 0.2)' }}>
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.52 * scaleMod}cqw`,
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    color: deep,
                    textTransform: 'uppercase',
                  }}
                >
                  ROSE COUNT
                </span>
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.52 * scaleMod}cqw`,
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    color: colors.terracotta,
                    textTransform: 'uppercase',
                  }}
                >
                  PREORDER
                </span>
              </div>

              {coverPriceTiers.map((tier, idx) => (
                <div
                  key={tier.id}
                  className="flex items-center justify-between gap-[0.8cqw] py-[0.42cqw]"
                  style={{
                    borderBottom:
                      idx < coverPriceTiers.length - 1
                        ? '1px dashed rgba(75, 18, 34, 0.22)'
                        : undefined,
                  }}
                >
                  <span
                    style={{
                      ...headingStyle,
                      fontSize: `${2.45 * scaleMod}cqw`,
                      fontWeight: 700,
                      color: colors.inkPrimary,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {tier.stemCount}
                  </span>
                  <span
                    className="px-[1.1cqw] py-[0.22cqw] rounded-xs"
                    style={{
                      backgroundColor: deep,
                      color: cream,
                      ...headingStyle,
                      fontSize: `${2.35 * scaleMod}cqw`,
                      fontWeight: 700,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {tier.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-[0.7cqw] relative z-10">
              {s1.subheading && (
                <p
                  style={{
                    ...bodyStyle,
                    fontSize: `${1.68 * scaleMod}cqw`,
                    lineHeight: 1.32,
                    color: '#F5E4E7',
                  }}
                >
                  {s1.subheading}
                </p>
              )}
              <div
                className="px-[1.4cqw] py-[0.55cqw] border text-center"
                style={{
                  backgroundColor: gold,
                  borderColor: cream,
                  color: '#23060E',
                  ...bodyStyle,
                  fontSize: `${1.72 * scaleMod}cqw`,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                {s1.ctaText || 'Book Before Jan 31'}
              </div>
            </div>
          </div>

          {/* Right Porcelain Cream Arch Bouquet Gallery + Tilted Postage Stamp + Wax Seal */}
          <div
            className="col-span-6 p-[2.6cqw] relative flex flex-col items-center justify-center overflow-hidden"
            style={{
              backgroundColor: cream,
              backgroundImage: `repeating-linear-gradient(90deg, rgba(181, 91, 106, 0.08) 0cqw, rgba(181, 91, 106, 0.08) 3.4cqw, transparent 3.4cqw, transparent 6.8cqw)`,
            }}
          >
            {/* Main Arched Bouquet Frame */}
            <div
              className="w-[88%] h-[78%] p-[0.8cqw] shadow-xl border-2 relative z-10 overflow-hidden"
              style={{
                backgroundColor: '#FFFDF9',
                borderColor: gold,
                borderRadius: '22cqw 22cqw 1cqw 1cqw',
              }}
            >
              <FloralMediaFrame
                placement={placement}
                illustration={illustration}
                fallbackPhotoId="roses_blush_pink"
                colors={colors}
                roundedClass="rounded-none"
                className="h-full"
              />
            </div>

            {/* Overlapping Secondary Tilted Scalloped Stamp Plate */}
            <div
              className="absolute bottom-[3.2cqw] left-[2.2cqw] w-[19cqw] h-[22cqw] p-[0.55cqw] shadow-2xl border -rotate-6 z-20 overflow-hidden"
              style={{
                backgroundColor: '#FFFDF9',
                borderColor: deep,
              }}
            >
              <img
                src={stampPhoto}
                alt="Velvet Crimson Rose Accent"
                className="w-full h-full object-cover block"
              />
            </div>

            {/* Embossed Wax Seal Bottom Right */}
            <div className="absolute bottom-[2.4cqw] right-[2.0cqw] z-30">
              <EmbossedWaxSeal colors={colors} sizeCqw={8.4 * scaleMod} label="02·14" />
            </div>
          </div>
        </div>
      );
    }

    // 0. LOVE-LETTER POSTAGE — Exact Instagram Style (1/15): Vertical crimson/rose stripes, oversized stepped serif "VALENTINE'S / Day / Menu", cream satin ribbon bow + double heart locket '27, and slender preorder strip
    case 'valentine_postage': {
      const blushInk = '#FBE2E6';
      const creamInk = '#FAF2E8';
      const deepCrimson = colors.deepAccent || '#861922';
      const rawHeadline = (s1.headline || "VALENTINE'S").trim();
      const rawSubHeadline = (s1.subHeadline || 'Day').trim();
      const topFirstChar = rawHeadline.charAt(0);
      const topRestChars = rawHeadline.slice(1);
      const topScale = rawHeadline.length > 14 ? 0.78 : rawHeadline.length > 10 ? 0.9 : 1;

      return (
        <div
          className="flex-1 w-full relative overflow-hidden flex flex-col justify-between px-[3.2cqw] pt-[1.8cqw] pb-[1.4cqw]"
          style={{ backgroundColor: deepCrimson }}
        >
          <StripedPostageBackdrop colors={colors} showCornerFlowers={true} />

          {/* Top Stepped Display Title — Oversized Initial V + ALENTINE'S */}
          <div className="relative z-20 flex flex-col shrink-0 pointer-events-none">
            <div className="flex items-baseline justify-start pl-[0.6cqw]">
              <span
                style={{
                  ...headingStyle,
                  fontSize: `${12.2 * scaleMod * topScale}cqw`,
                  lineHeight: 0.78,
                  color: blushInk,
                  fontWeight: 400,
                  textShadow: '0 4px 18px rgba(32, 4, 8, 0.42)',
                }}
              >
                {topFirstChar}
              </span>
              <span
                style={{
                  ...headingStyle,
                  fontSize: `${6.1 * scaleMod * topScale}cqw`,
                  lineHeight: 0.88,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  color: blushInk,
                  fontWeight: 400,
                  textShadow: '0 4px 16px rgba(32, 4, 8, 0.42)',
                }}
              >
                {topRestChars}
              </span>
            </div>

            {rawSubHeadline && (
              <div className="flex items-baseline justify-end pr-[1.2cqw] -mt-[1.4cqw]">
                <span
                  style={{
                    ...headingStyle,
                    fontSize: `${10.4 * scaleMod}cqw`,
                    lineHeight: 0.78,
                    color: blushInk,
                    fontWeight: 400,
                    textShadow: '0 4px 18px rgba(32, 4, 8, 0.42)',
                  }}
                >
                  {rawSubHeadline.charAt(0)}
                </span>
                <span
                  style={{
                    ...headingStyle,
                    fontSize: `${5.6 * scaleMod}cqw`,
                    lineHeight: 0.85,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: blushInk,
                    fontWeight: 400,
                    textShadow: '0 4px 16px rgba(32, 4, 8, 0.42)',
                  }}
                >
                  {rawSubHeadline.slice(1)}
                </span>
              </div>
            )}
          </div>

          {/* Center Flowing Satin Ribbon Bow & Double Heart Locket ('27 + Bouquet Photo) */}
          <div className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center -my-[2.4cqw]">
            <ValentineHeartLocketHero
              colors={colors}
              placement={placement}
              illustration={illustration}
              yearText="'27"
              handleText={s1.footer || '@gvfloral'}
            />
          </div>

          {/* Bottom Stepped "MENU" Wordmark + Compact Scalloped Preorder Menu Strip */}
          <div className="relative z-20 shrink-0 flex flex-col gap-[0.65cqw]">
            <div className="flex items-end justify-between gap-[1.0cqw] px-[0.4cqw]">
              <span
                className="px-[1.1cqw] py-[0.28cqw] border rounded-xs"
                style={{
                  backgroundColor: 'rgba(58, 9, 14, 0.58)',
                  borderColor: 'rgba(250, 242, 232, 0.48)',
                  ...bodyStyle,
                  fontSize: `${1.58 * scaleMod}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color: creamInk,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {s1.preOrderStart || 'Preorders: Jan 3–31, 2027'}
              </span>

              <div className="flex items-baseline leading-none">
                <span
                  style={{
                    ...headingStyle,
                    fontSize: `${9.2 * scaleMod}cqw`,
                    lineHeight: 0.76,
                    color: blushInk,
                    fontWeight: 400,
                    textShadow: '0 4px 18px rgba(32, 4, 8, 0.44)',
                  }}
                >
                  M
                </span>
                <span
                  style={{
                    ...headingStyle,
                    fontSize: `${4.9 * scaleMod}cqw`,
                    lineHeight: 0.82,
                    letterSpacing: '0.05em',
                    color: blushInk,
                    fontWeight: 400,
                    textShadow: '0 4px 16px rgba(32, 4, 8, 0.44)',
                  }}
                >
                  ENU
                </span>
              </div>
            </div>

            {/* Clean Translucent Cream Preorder Ledger Strip (Preserves 2027 Prices without obscuring locket) */}
            <div
              className={`grid ${
                coverPriceTiers.length >= 5
                  ? 'grid-cols-5'
                  : coverPriceTiers.length === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-4'
              } gap-[0.55cqw] px-[0.9cqw] py-[0.65cqw] border rounded-xs`}
              style={{
                backgroundColor: 'rgba(250, 242, 232, 0.96)',
                borderColor: 'rgba(250, 242, 232, 0.85)',
                boxShadow: '0 8px 22px rgba(24, 3, 7, 0.34)',
              }}
            >
              {coverPriceTiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex flex-col items-center justify-center text-center py-[0.3cqw] px-[0.25cqw] border rounded-xs"
                  style={{
                    backgroundColor: '#FFFDF9',
                    borderColor: 'rgba(134, 25, 34, 0.24)',
                  }}
                >
                  <span
                    style={{
                      ...bodyStyle,
                      fontSize: `${(coverPriceTiers.length >= 5 ? 1.28 : 1.5) * scaleMod}cqw`,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: colors.inkPrimary,
                      fontVariantNumeric: 'tabular-nums',
                      lineHeight: 1.1,
                    }}
                  >
                    {tier.stemCount}
                  </span>
                  <span
                    style={{
                      ...headingStyle,
                      fontSize: `${(coverPriceTiers.length >= 5 ? 2.35 : 2.75) * scaleMod}cqw`,
                      fontWeight: 700,
                      fontStyle: 'italic',
                      color: deepCrimson,
                      fontVariantNumeric: 'tabular-nums',
                      lineHeight: 1.05,
                    }}
                  >
                    {tier.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 0B. CRIMSON RIBBON HEIRLOOM — Deep velvet burgundy mat, satin bow arch cameo, gold filigree, 4-tier ledger & wax seal
    case 'valentine_ribbon_heirloom': {
      const creamInk = '#FAF2E8';
      const blushInk = '#F6D8DC';
      const goldInk = '#E6C993';
      const deepCrimson = colors.deepAccent || '#73141F';
      const headlineStr = (s1.headline || "Valentine's Reserve").trim();
      const headScale = headlineStr.length > 18 ? 0.78 : headlineStr.length > 13 ? 0.88 : 1;

      return (
        <div
          className="flex-1 w-full relative overflow-hidden flex flex-col justify-between px-[3.8cqw] py-[2.0cqw]"
          style={{ backgroundColor: deepCrimson }}
        >
          <CrimsonVelvetMatBackdrop colors={colors} />

          {/* Header Heirloom Crest & Headline */}
          <div className="relative z-20 flex flex-col items-center text-center gap-[0.35cqw] shrink-0">
            <span
              style={{
                ...bodyStyle,
                fontSize: `${1.88 * scaleMod}cqw`,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: goldInk,
                fontWeight: 700,
              }}
            >
              {s1.eyebrow}
            </span>
            <h1
              className="text-balance"
              style={{
                ...headingStyle,
                fontSize: `${6.4 * scaleMod * headScale}cqw`,
                lineHeight: 0.96,
                color: creamInk,
                textShadow: '0 2px 12px rgba(20, 2, 5, 0.45)',
              }}
            >
              {headlineStr}
            </h1>
            {s1.subHeadline && (
              <p
                style={{
                  fontFamily: scriptFont,
                  fontSize: `${4.1 * scaleMod}cqw`,
                  lineHeight: 0.96,
                  color: blushInk,
                }}
              >
                {s1.subHeadline}
              </p>
            )}
          </div>

          {/* Center Arched Velvet Cameo Tied with Ivory Satin Ribbon */}
          <div className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center my-[-0.35cqw]">
            <RibbonRosetteHeroFrame colors={colors} placement={placement} />
          </div>

          {/* Bottom Ivory Stationery Preorder Plaque + Embossed Wax Seal */}
          <div
            className="relative z-20 px-[2.4cqw] py-[1.35cqw] border rounded-xs flex items-center justify-between gap-[1.6cqw] shrink-0"
            style={{
              backgroundColor: 'rgba(252, 246, 238, 0.98)',
              borderColor: colors.metallicAccent,
              boxShadow: '0 10px 26px rgba(24, 3, 7, 0.35)',
            }}
          >
            <div className="min-w-0 flex-1 flex flex-col gap-[0.6cqw]">
              <div
                className="flex items-center justify-between gap-[1cqw] flex-wrap border-b pb-[0.4cqw]"
                style={{ borderColor: 'rgba(134, 25, 34, 0.18)' }}
              >
                <span
                  style={{
                    ...bodyStyle,
                    fontSize: `${2.05 * scaleMod}cqw`,
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: colors.deepAccent,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {s1.preOrderStart}
                </span>
                <span
                  className="px-[1.2cqw] py-[0.28cqw] rounded-xs"
                  style={{
                    backgroundColor: colors.deepAccent,
                    color: '#FAF2E8',
                    ...bodyStyle,
                    fontSize: `${1.65 * scaleMod}cqw`,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  {s1.ctaText}
                </span>
              </div>

              <div
                className={`grid ${
                  coverPriceTiers.length >= 5
                    ? 'grid-cols-5'
                    : coverPriceTiers.length === 3
                    ? 'grid-cols-3'
                    : 'grid-cols-4'
                } gap-[0.6cqw]`}
              >
                {coverPriceTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="flex flex-col items-center text-center py-[0.42cqw] px-[0.3cqw] border rounded-xs"
                    style={{
                      backgroundColor: '#FFFDF9',
                      borderColor: 'rgba(197, 162, 103, 0.55)',
                    }}
                  >
                    <span
                      style={{
                        ...bodyStyle,
                        fontSize: `${(coverPriceTiers.length >= 5 ? 1.28 : 1.52) * scaleMod}cqw`,
                        fontWeight: 700,
                        color: colors.inkPrimary,
                        textTransform: 'uppercase',
                      }}
                    >
                      {tier.stemCount}
                    </span>
                    <span
                      style={{
                        ...headingStyle,
                        fontSize: `${(coverPriceTiers.length >= 5 ? 2.3 : 2.72) * scaleMod}cqw`,
                        fontWeight: 700,
                        color: colors.deepAccent,
                        fontVariantNumeric: 'tabular-nums',
                        lineHeight: 1.05,
                      }}
                    >
                      {tier.price}
                    </span>
                  </div>
                ))}
              </div>

              <p
                style={{
                  ...bodyStyle,
                  fontSize: `${1.76 * scaleMod}cqw`,
                  lineHeight: 1.26,
                  fontWeight: 600,
                  color: colors.inkPrimary,
                }}
              >
                {s1.subheading}
              </p>
            </div>
            <EmbossedWaxSeal colors={colors} sizeCqw={7.8 * scaleMod} label="02·14" />
          </div>
        </div>
      );
    }

    // 0C. BLUSH GINGHAM & AIRMAIL STAMPS — Soft woven blush gingham, Par Avion border, perforated postage floral photo & legible ledger
    case 'valentine_airmail_suite': {
      const headlineStr = (s1.headline || "Love Letters '27").trim();
      const headScale = headlineStr.length > 17 ? 0.78 : headlineStr.length > 12 ? 0.88 : 1;

      return (
        <div
          className="flex-1 w-full relative overflow-hidden flex flex-col justify-between px-[3.8cqw] py-[2.0cqw]"
          style={{ backgroundColor: '#FBF2EE' }}
        >
          <GinghamAirmailBackdrop colors={colors} />

          {/* Header Masthead Plaque */}
          <div
            className="relative z-20 px-[2.4cqw] py-[1.1cqw] border rounded-xs flex flex-col items-center text-center gap-[0.3cqw] shrink-0"
            style={{
              backgroundColor: 'rgba(255, 251, 245, 0.96)',
              borderColor: colors.deepAccent,
              boxShadow: '0 4px 14px rgba(93, 31, 40, 0.1)',
            }}
          >
            <div className="flex items-center justify-between w-full gap-[1cqw] border-b pb-[0.35cqw]" style={{ borderColor: colors.borderHairline }}>
              <span
                style={{
                  ...bodyStyle,
                  fontSize: `${1.75 * scaleMod}cqw`,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: colors.terracotta,
                  fontWeight: 700,
                }}
              >
                {s1.eyebrow}
              </span>
              <span
                style={{
                  ...bodyStyle,
                  fontSize: `${1.75 * scaleMod}cqw`,
                  letterSpacing: '0.14em',
                  color: colors.deepAccent,
                  fontWeight: 700,
                }}
              >
                PAR AVION · 02/14
              </span>
            </div>
            <h1
              className="text-balance mt-[0.15cqw]"
              style={{
                ...headingStyle,
                fontSize: `${6.1 * scaleMod * headScale}cqw`,
                lineHeight: 0.96,
                color: colors.deepAccent,
              }}
            >
              {headlineStr}
            </h1>
            {s1.subHeadline && (
              <p
                style={{
                  fontFamily: scriptFont,
                  fontSize: `${3.65 * scaleMod}cqw`,
                  lineHeight: 0.95,
                  color: colors.terracotta,
                }}
              >
                {s1.subHeadline}
              </p>
            )}
          </div>

          {/* Center Perforated Scalloped Postage Stamp Postcard Photo */}
          <div className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center my-[-0.35cqw]">
            <AirmailPostcardHero
              colors={colors}
              placement={placement}
              tagline="25 · 50 · 75 · 100 Fresh Roses"
            />
          </div>

          {/* Bottom Love-Letter Stationery Preorder Ledger */}
          <div
            className="relative z-20 px-[2.4cqw] py-[1.25cqw] border rounded-xs flex flex-col gap-[0.65cqw] shrink-0"
            style={{
              backgroundColor: 'rgba(255, 251, 245, 0.97)',
              borderColor: colors.metallicAccent,
              boxShadow: '0 6px 18px rgba(93, 31, 40, 0.14)',
            }}
          >
            <div
              className="flex items-center justify-between gap-[1cqw] flex-wrap border-b pb-[0.45cqw]"
              style={{ borderColor: 'rgba(134, 25, 34, 0.18)' }}
            >
              <span
                style={{
                  ...bodyStyle,
                  fontSize: `${2.04 * scaleMod}cqw`,
                  fontWeight: 800,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: colors.deepAccent,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {s1.preOrderStart}
              </span>
              <span
                className="px-[1.5cqw] py-[0.3cqw] rounded-xs"
                style={{
                  backgroundColor: colors.deepAccent,
                  color: '#FAF2E8',
                  ...bodyStyle,
                  fontSize: `${1.68 * scaleMod}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {s1.ctaText}
              </span>
            </div>

            <div
              className={`grid ${
                coverPriceTiers.length >= 5
                  ? 'grid-cols-5'
                  : coverPriceTiers.length === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-4'
              } gap-[0.65cqw]`}
            >
              {coverPriceTiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex flex-col items-center text-center py-[0.45cqw] px-[0.3cqw] border rounded-xs"
                  style={{
                    backgroundColor: '#FAF2E8',
                    borderColor: 'rgba(134, 25, 34, 0.25)',
                  }}
                >
                  <span
                    style={{
                      ...bodyStyle,
                      fontSize: `${(coverPriceTiers.length >= 5 ? 1.3 : 1.58) * scaleMod}cqw`,
                      fontWeight: 700,
                      color: colors.inkPrimary,
                      textTransform: 'uppercase',
                    }}
                  >
                    {tier.stemCount}
                  </span>
                  <span
                    style={{
                      ...headingStyle,
                      fontSize: `${(coverPriceTiers.length >= 5 ? 2.4 : 2.85) * scaleMod}cqw`,
                      fontWeight: 700,
                      color: colors.deepAccent,
                      fontVariantNumeric: 'tabular-nums',
                      lineHeight: 1.05,
                    }}
                  >
                    {tier.price}
                  </span>
                </div>
              ))}
            </div>

            <p
              className="text-center"
              style={{
                ...bodyStyle,
                fontSize: `${1.8 * scaleMod}cqw`,
                lineHeight: 1.28,
                fontWeight: 600,
                color: colors.inkPrimary,
              }}
            >
              {s1.subheading}
            </p>
          </div>
        </div>
      );
    }

    // 0D. ALL ROSE BOUQUETS '27 — Crimson striped backdrop framed by 4 real wrapped bouquets + bold centered menu
    case 'valentine_bouquet_showcase': {
      const deepCrimson = colors.deepAccent || '#861922';
      const creamInk = '#FAF2E8';
      const blushInk = '#FBE6E9';
      const gold = colors.metallicAccent || '#C5A267';
      const headlineStr = (s1.headline || 'ALL ROSE').trim();
      const headScale = headlineStr.length > 14 ? 0.78 : headlineStr.length > 10 ? 0.88 : 1;

      const topRightFeaturedPhoto =
        placement?.photoId === 'custom' && placement.customDataUrl
          ? placement.customDataUrl
          : getFloralPhoto(placement?.photoId || 'roses_crimson_velvet', colors).src;
      const topLeftPhoto = getFloralPhoto('roses_blush_pink', colors).src;
      const bottomLeftPhoto = getFloralPhoto('light_pink_white_roses', colors).src;
      const bottomRightPhoto = getFloralPhoto('grand_hundred_bouquet', colors).src;

      return (
        <div
          className="flex-1 w-full relative overflow-hidden flex flex-col justify-between px-[3.2cqw] pt-[2.0cqw] pb-[1.8cqw]"
          style={{ backgroundColor: deepCrimson }}
        >
          <StripedPostageBackdrop colors={colors} showCornerFlowers={true} />

          {/* Outer gold archival frame */}
          <div
            className="absolute inset-[1.0cqw] border pointer-events-none z-10"
            style={{ borderColor: 'rgba(250, 242, 232, 0.34)' }}
          />

          {/* Top Editorial Masthead: ALL ROSE + cursive Bouquets */}
          <div className="relative z-30 flex flex-col shrink-0">
            <div className="flex items-baseline justify-between gap-[1.2cqw]">
              <h1
                className="text-balance tracking-[0.03em]"
                style={{
                  ...headingStyle,
                  fontSize: `${7.4 * scaleMod * headScale}cqw`,
                  lineHeight: 0.92,
                  color: creamInk,
                  textShadow: '0 3px 16px rgba(28, 3, 6, 0.5)',
                }}
              >
                {headlineStr}
              </h1>
              <span
                className="shrink-0"
                style={{
                  fontFamily: scriptFont,
                  fontSize: `${4.6 * scaleMod}cqw`,
                  lineHeight: 0.85,
                  color: blushInk,
                  textShadow: '0 2px 10px rgba(28, 3, 6, 0.45)',
                  transform: 'rotate(-4deg)',
                }}
              >
                {s1.subHeadline || 'Bouquets'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-[1cqw] mt-[0.35cqw] pb-[0.55cqw] border-b" style={{ borderColor: 'rgba(250, 242, 232, 0.34)' }}>
              <span
                style={{
                  ...bodyStyle,
                  fontSize: `${1.68 * scaleMod}cqw`,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: blushInk,
                  fontWeight: 700,
                }}
              >
                {s1.eyebrow || 'PINK · RED · LIGHT PINK · YELLOW · WHITE · BLUE'}
              </span>
              <span
                className="shrink-0 px-[1.0cqw] py-[0.18cqw] border"
                style={{
                  ...bodyStyle,
                  fontSize: `${1.55 * scaleMod}cqw`,
                  letterSpacing: '0.14em',
                  color: creamInk,
                  borderColor: 'rgba(250, 242, 232, 0.5)',
                  backgroundColor: 'rgba(54, 8, 12, 0.52)',
                  fontWeight: 700,
                }}
              >
                02 · 14 · ’27
              </span>
            </div>
          </div>

          {/* Middle 4-Corner Real Bouquet Showcase Framing Centered Pricing Stack */}
          <div className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center my-[0.4cqw]">
            {/* Top-Left Real Wrapped Bouquet */}
            <div
              className="absolute top-[0.5cqw] -left-[1.2cqw] w-[25.5cqw] h-[24cqw] p-[0.65cqw] shadow-2xl border-2 -rotate-6 z-10 overflow-hidden"
              style={{
                backgroundColor: '#FFFDF9',
                borderColor: gold,
                borderRadius: '1.2cqw',
              }}
            >
              <img
                src={topLeftPhoto}
                alt="Blush Pink Garden Rose Bouquet"
                className="w-full h-full object-cover rounded-xs block"
              />
            </div>

            {/* Top-Right Featured Bouquet (Follows Selected Floral Photo!) */}
            <div
              className="absolute top-[0.5cqw] -right-[1.2cqw] w-[25.5cqw] h-[24cqw] p-[0.65cqw] shadow-2xl border-2 rotate-6 z-10 overflow-hidden"
              style={{
                backgroundColor: '#FFFDF9',
                borderColor: gold,
                borderRadius: '1.2cqw',
              }}
            >
              <img
                src={topRightFeaturedPhoto}
                alt="Featured Luxury Crimson Rose Bouquet"
                className="w-full h-full object-cover rounded-xs block"
                style={{
                  objectPosition: `${placement?.posX ?? 50}% ${placement?.posY ?? 50}%`,
                }}
              />
            </div>

            {/* Bottom-Left Real Wrapped Bouquet */}
            <div
              className="absolute bottom-[0.5cqw] -left-[1.2cqw] w-[25.5cqw] h-[24cqw] p-[0.65cqw] shadow-2xl border-2 rotate-5 z-10 overflow-hidden"
              style={{
                backgroundColor: '#FFFDF9',
                borderColor: '#FBE6E9',
                borderRadius: '1.2cqw',
              }}
            >
              <img
                src={bottomLeftPhoto}
                alt="Light Pink and White Rose Bouquet"
                className="w-full h-full object-cover rounded-xs block"
              />
            </div>

            {/* Bottom-Right Real Wrapped Bouquet */}
            <div
              className="absolute bottom-[0.5cqw] -right-[1.2cqw] w-[25.5cqw] h-[24cqw] p-[0.65cqw] shadow-2xl border-2 -rotate-5 z-10 overflow-hidden"
              style={{
                backgroundColor: '#FFFDF9',
                borderColor: '#FBE6E9',
                borderRadius: '1.2cqw',
              }}
            >
              <img
                src={bottomRightPhoto}
                alt="Grand 100-Rose Couture Bouquet"
                className="w-full h-full object-cover rounded-xs block"
              />
            </div>

            {/* Centered High-Contrast Menu Medallion */}
            <div
              className="relative z-30 w-[56cqw] px-[2.4cqw] py-[1.8cqw] border-2 shadow-2xl flex flex-col items-center text-center gap-[0.95cqw]"
              style={{
                backgroundColor: 'rgba(64, 10, 16, 0.92)',
                borderColor: gold,
                boxShadow: '0 14px 36px rgba(18, 2, 5, 0.55)',
                borderRadius: '0.6cqw',
              }}
            >
              <span
                style={{
                  ...bodyStyle,
                  fontSize: `${1.58 * scaleMod}cqw`,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: blushInk,
                  fontWeight: 700,
                }}
              >
                PREORDER MENU ’27
              </span>

              <div className="w-full flex flex-col gap-[0.65cqw]">
                {coverPriceTiers.map((tier, idx) => (
                  <div
                    key={tier.id}
                    className="flex items-center justify-between gap-[1.2cqw] pb-[0.55cqw]"
                    style={{
                      borderBottom:
                        idx < coverPriceTiers.length - 1
                          ? '1px dashed rgba(250, 242, 232, 0.32)'
                          : undefined,
                    }}
                  >
                    <span
                      style={{
                        ...headingStyle,
                        fontSize: `${2.75 * scaleMod}cqw`,
                        fontWeight: 700,
                        color: creamInk,
                        letterSpacing: '0.03em',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {tier.stemCount.toUpperCase()}
                    </span>
                    <span
                      className="px-[1.15cqw] py-[0.18cqw] rounded-xs"
                      style={{
                        backgroundColor: creamInk,
                        color: deepCrimson,
                        ...headingStyle,
                        fontSize: `${2.65 * scaleMod}cqw`,
                        fontWeight: 800,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {tier.price}
                    </span>
                  </div>
                ))}
              </div>

              <span
                className="px-[1.2cqw] py-[0.3cqw] border rounded-xs"
                style={{
                  borderColor: 'rgba(250, 242, 232, 0.45)',
                  backgroundColor: 'rgba(250, 242, 232, 0.12)',
                  ...bodyStyle,
                  fontSize: `${1.45 * scaleMod}cqw`,
                  fontWeight: 600,
                  color: creamInk,
                }}
              >
                Ribbon Add-On $10 · Free on 50+ Roses
              </span>
            </div>
          </div>

          {/* Bottom Preorder Window & CTA Plaque */}
          <div
            className="relative z-30 px-[2.4cqw] py-[1.05cqw] border rounded-xs flex flex-col gap-[0.45cqw] shrink-0"
            style={{
              backgroundColor: 'rgba(250, 242, 232, 0.97)',
              borderColor: gold,
              boxShadow: '0 8px 24px rgba(24, 3, 7, 0.35)',
            }}
          >
            <div className="flex items-center justify-between gap-[1cqw] flex-wrap">
              <span
                style={{
                  ...bodyStyle,
                  fontSize: `${2.0 * scaleMod}cqw`,
                  fontWeight: 800,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: deepCrimson,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {s1.preOrderStart}
              </span>
              <span
                className="px-[1.4cqw] py-[0.26cqw] rounded-xs"
                style={{
                  backgroundColor: deepCrimson,
                  color: creamInk,
                  ...bodyStyle,
                  fontSize: `${1.62 * scaleMod}cqw`,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {s1.ctaText}
              </span>
            </div>
            <p
              className="text-center"
              style={{
                ...bodyStyle,
                fontSize: `${1.72 * scaleMod}cqw`,
                lineHeight: 1.24,
                fontWeight: 600,
                color: colors.inkPrimary,
              }}
            >
              {s1.subheading}
            </p>
          </div>
        </div>
      );
    }

    // 1. EDITORIAL LUXURY — Oversized display typography anchored above dramatic floral photography
    case 'editorial_luxury':
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[5cqw] pt-[2.2cqw] pb-[2.8cqw] gap-[2cqw] overflow-hidden">
          <div className="flex flex-col items-center text-center gap-[1.0cqw] shrink-0">
            <span
              style={{
                ...bodyStyle,
                fontSize: fsMicro,
                letterSpacing: '0.2em',
                color: colors.inkMuted,
                textTransform: 'uppercase',
                fontWeight: 600,
                lineHeight: 1.25,
              }}
            >
              {s1.eyebrow}
            </span>
            <h1
              className="text-balance"
              style={{
                ...headingStyle,
                fontSize: `${8.8 * scaleMod}cqw`,
                color: colors.deepAccent,
              }}
            >
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p
                style={{
                  ...headingStyle,
                  fontSize: `${4.1 * scaleMod}cqw`,
                  lineHeight: 1.12,
                  color: colors.terracotta === '#F1C3AF' ? colors.mutedAccent : colors.terracotta,
                }}
              >
                {s1.subHeadline}
              </p>
            )}
          </div>

          <div className="flex-1 min-h-0 relative w-full">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="roses_crimson_velvet"
              colors={colors}
              roundedClass="rounded-sm"
              borderColor={colors.metallicAccent}
            />
            <div
              className="absolute inset-x-[2.5cqw] bottom-[2cqw] px-[2.6cqw] py-[1.4cqw] flex items-center justify-between gap-[2cqw]"
              style={{
                backgroundColor: 'rgba(250, 246, 240, 0.95)',
                border: `1px solid ${colors.metallicAccent}`,
              }}
            >
              <span
                style={{ ...bodyStyle, fontSize: `${2.0 * scaleMod}cqw`, color: colors.inkPrimary, lineHeight: 1.25 }}
              >
                {s1.subheading}
              </span>
              <span
                className="shrink-0 font-semibold"
                style={{ ...bodyStyle, fontSize: `${2.0 * scaleMod}cqw`, color: colors.deepAccent, fontVariantNumeric: 'tabular-nums' }}
              >
                {s1.preOrderStart}
              </span>
            </div>
          </div>
        </div>
      );

    // 2. FLORAL MAGAZINE — Couture masthead & editorial issue bars
    case 'floral_magazine':
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[4.8cqw] py-[2.4cqw] gap-[1.8cqw] overflow-hidden">
          <div
            className="flex items-center justify-between border-y py-[0.9cqw]"
            style={{ borderColor: colors.deepAccent }}
          >
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.18em', color: colors.deepAccent, fontWeight: 600 }}>
              VOL. II · ATELIER ISSUE
            </span>
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.16em', color: colors.inkMuted }}>
              {s1.preOrderStart}
            </span>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.8cqw] items-stretch">
            <div className="col-span-7 relative min-h-0">
              <FloralMediaFrame
                placement={placement}
                illustration={illustration}
                fallbackPhotoId="grand_hundred_bouquet"
                colors={colors}
                roundedClass="rounded-none"
                borderColor={colors.borderHairline}
              />
            </div>
            <div className="col-span-5 flex flex-col justify-between py-[1cqw]">
              <div className="flex flex-col gap-[1.2cqw]">
                <span
                  style={{
                    fontFamily: scriptFont,
                    fontSize: `${4.6 * scaleMod}cqw`,
                    color: colors.metallicAccent,
                    lineHeight: 1.05,
                  }}
                >
                  Seasonal Feature
                </span>
                <h1
                  className="text-balance"
                  style={{
                    ...headingStyle,
                    fontSize: `${6.2 * scaleMod}cqw`,
                    color: colors.deepAccent,
                  }}
                >
                  {s1.headline}
                </h1>
                {s1.subHeadline && (
                  <p style={{ ...headingStyle, fontSize: `${3.1 * scaleMod}cqw`, color: colors.inkPrimary }}>
                    {s1.subHeadline}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-[1.4cqw] border-t pt-[1.5cqw]" style={{ borderColor: colors.borderHairline }}>
                <p style={{ ...bodyStyle, fontSize: `${2.1 * scaleMod}cqw`, lineHeight: 1.45, color: colors.inkMuted }}>
                  {s1.subheading}
                </p>
                <span
                  className="px-[1.8cqw] py-[1.1cqw] text-center"
                  style={{
                    ...bodyStyle,
                    backgroundColor: colors.deepAccent,
                    color: '#FAF6F0',
                    fontSize: `${1.95 * scaleMod}cqw`,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                  }}
                >
                  {s1.ctaText}
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    // 3. CINEMATIC ROMANCE — Dark burgundy twilight chiaroscuro
    case 'cinematic_romance':
      return (
        <div
          className="flex-1 w-full relative overflow-hidden flex flex-col justify-between p-[5cqw]"
          style={{ backgroundColor: '#24090E' }}
        >
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="macro_rosebud_awakening"
              colors={colors}
              roundedClass="rounded-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 42%, rgba(36,9,14,0.12) 0%, rgba(36,9,14,${Math.min(0.92, scrimAlpha + 0.35)}) 78%)`,
              }}
            />
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.22em', color: '#F1C3AF', fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <span style={{ ...bodyStyle, fontSize: fsMicro, color: '#FAF6F0', opacity: 0.85 }}>
              {s1.preOrderEnd}
            </span>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center gap-[1.6cqw] mt-auto mb-[1cqw]">
            <h1
              className="text-balance"
              style={{
                ...headingStyle,
                fontSize: `${8.6 * scaleMod}cqw`,
                color: '#FDF8F0',
                textShadow: '0 4px 24px rgba(0,0,0,0.45)',
              }}
            >
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p
                style={{
                  ...headingStyle,
                  fontSize: `${4.1 * scaleMod}cqw`,
                  color: '#E2B4B2',
                  letterSpacing: '0.18em',
                }}
              >
                {s1.subHeadline}
              </p>
            )}
            <div className="w-[14cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
            <p className="max-w-[82%]" style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.45, color: '#FAF6F0' }}>
              {s1.subheading}
            </p>
            <div className="flex items-center gap-[2.5cqw] mt-[0.5cqw]">
              <span style={{ ...bodyStyle, fontSize: `${2.1 * scaleMod}cqw`, color: '#F1C3AF', fontWeight: 600 }}>
                {s1.preOrderStart}
              </span>
              <span className="px-[2.6cqw] py-[1cqw] border" style={{ ...bodyStyle, fontSize: `${2 * scaleMod}cqw`, borderColor: '#E2B4B2', color: '#FDF8F0' }}>
                {s1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    // 4. TYPOGRAPHY OVERLOAD — Bold oversized poster type framing crisp rose inset
    case 'typography_overload':
      return (
        <div
          className="flex-1 w-full flex flex-col justify-between px-[4.5cqw] py-[2.2cqw] gap-[1.5cqw] overflow-hidden"
          style={{ backgroundColor: colors.primarySurface }}
        >
          <div className="flex flex-col leading-none">
            <div className="flex items-baseline justify-between gap-[2cqw]">
              <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.2em', color: colors.inkMuted, fontWeight: 600 }}>
                {s1.preOrderStart}
              </span>
              <span style={{ ...bodyStyle, fontSize: fsMicro, color: colors.deepAccent, fontWeight: 700 }}>
                {s1.preOrderEnd}
              </span>
            </div>
            <h1
              className="text-balance mt-[0.6cqw]"
              style={{
                ...headingStyle,
                fontSize: `${10.5 * scaleMod}cqw`,
                lineHeight: 0.88,
                color: colors.deepAccent,
              }}
            >
              {s1.headline}
            </h1>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.5cqw] items-center">
            <div className="col-span-7 h-full min-h-0">
              <FloralMediaFrame
                placement={placement}
                illustration={illustration}
                fallbackPhotoId="red_obsession_roses"
                colors={colors}
                roundedClass="rounded-sm"
                borderColor={colors.deepAccent}
              />
            </div>
            <div className="col-span-5 flex flex-col justify-center gap-[1.5cqw]">
              {s1.subHeadline && (
                <p
                  style={{
                    ...headingStyle,
                    fontSize: `${5.2 * scaleMod}cqw`,
                    lineHeight: 0.94,
                    color: colors.terracotta === '#F1C3AF' ? colors.mutedAccent : colors.terracotta,
                  }}
                >
                  {s1.subHeadline}
                </p>
              )}
              <div className="w-full h-[1px]" style={{ backgroundColor: colors.deepAccent }} />
              <p style={{ ...bodyStyle, fontSize: `${2.25 * scaleMod}cqw`, lineHeight: 1.45, color: colors.inkPrimary }}>
                {s1.subheading}
              </p>
              <span
                className="font-semibold underline underline-offset-4"
                style={{ ...bodyStyle, fontSize: `${2.15 * scaleMod}cqw`, color: colors.deepAccent }}
              >
                {s1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    // 5. ASYMMETRIC BLOOM — Offset bottom-right photography + wide open ivory negative space
    case 'asymmetric_bloom':
      return (
        <div className="flex-1 w-full relative overflow-hidden p-[5cqw] flex flex-col justify-between">
          <div className="w-[72%] flex flex-col gap-[1.4cqw] relative z-10">
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.2em', color: colors.inkMuted, fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <h1
              className="text-balance"
              style={{
                ...headingStyle,
                fontSize: `${8.2 * scaleMod}cqw`,
                color: colors.deepAccent,
              }}
            >
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${3.6 * scaleMod}cqw`, color: colors.inkPrimary }}>
                {s1.subHeadline}
              </p>
            )}
            <p className="max-w-[85%]" style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: colors.inkMuted }}>
              {s1.subheading}
            </p>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[3cqw] items-end mt-[2cqw]">
            <div className="col-span-5 flex flex-col gap-[1cqw] pb-[1cqw]">
              <div className="w-[10cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
              <span style={{ ...bodyStyle, fontSize: `${2.2 * scaleMod}cqw`, fontWeight: 600, color: colors.deepAccent }}>
                {s1.preOrderStart}
              </span>
              <span style={{ ...bodyStyle, fontSize: `${2.05 * scaleMod}cqw`, color: colors.inkMuted }}>
                {s1.ctaText}
              </span>
            </div>
            <div className="col-span-7 h-full min-h-[26cqw]">
              <FloralMediaFrame
                placement={placement}
                illustration={illustration}
                fallbackPhotoId="roses_blush_pink"
                colors={colors}
                roundedClass="rounded-t-[26cqw]"
                borderColor={colors.metallicAccent}
              />
            </div>
          </div>
        </div>
      );

    // 6. SPLIT LUXURY — Rich burgundy column contrasting edge-to-edge photography
    case 'split_luxury':
      return (
        <div className="flex-1 w-full grid grid-cols-12 overflow-hidden min-h-0">
          <div
            className="col-span-6 p-[4.5cqw] flex flex-col justify-between"
            style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}
          >
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.18em', color: '#F1C3AF', fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <div className="flex flex-col gap-[1.5cqw] my-auto">
              <h1
                className="text-balance"
                style={{
                  ...headingStyle,
                  fontSize: `${7.2 * scaleMod}cqw`,
                  color: '#FDF8F0',
                }}
              >
                {s1.headline}
              </h1>
              {s1.subHeadline && (
                <p style={{ ...headingStyle, fontSize: `${3.4 * scaleMod}cqw`, color: '#E2B4B2' }}>
                  {s1.subHeadline}
                </p>
              )}
              <div className="w-[10cqw] h-[1px]" style={{ backgroundColor: '#F1C3AF' }} />
              <p style={{ ...bodyStyle, fontSize: `${2.2 * scaleMod}cqw`, lineHeight: 1.5, color: 'rgba(250,246,240,0.88)' }}>
                {s1.subheading}
              </p>
            </div>
            <div className="border-t pt-[1.4cqw]" style={{ borderColor: 'rgba(241,195,175,0.35)' }}>
              <p style={{ ...bodyStyle, fontSize: `${2.1 * scaleMod}cqw`, fontWeight: 600, color: '#F1C3AF' }}>
                {s1.preOrderStart}
              </p>
              <p style={{ ...bodyStyle, fontSize: `${1.9 * scaleMod}cqw`, color: '#FAF6F0', marginTop: '0.3cqw' }}>
                {s1.ctaText}
              </p>
            </div>
          </div>

          <div className="col-span-6 h-full min-h-0">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="florist_hands_wrapping"
              colors={colors}
              roundedClass="rounded-none"
            />
          </div>
        </div>
      );

    // 7. FLOATING PETALS — Floral photography + delicate crimson/blush petal atmospheric layers
    case 'floating_petals':
      return (
        <div className="flex-1 w-full relative overflow-hidden flex flex-col justify-end">
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="scattered_crimson_petals"
              colors={colors}
              roundedClass="rounded-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, rgba(46,14,20,${Math.min(0.9, scrimAlpha + 0.34)}) 0%, rgba(46,14,20,0.22) 55%, rgba(46,14,20,0.08) 100%)`,
              }}
            />
          </div>

          <div className="relative z-20 p-[5.5cqw] flex flex-col items-center text-center gap-[1.5cqw]">
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.2em', color: '#F1C3AF', fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: fsDisplay, color: '#FDF8F0' }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ fontFamily: scriptFont, fontSize: `${5.2 * scaleMod}cqw`, color: '#F1C3AF' }}>
                {s1.subHeadline}
              </p>
            )}
            <p className="max-w-[82%]" style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.45, color: '#FAF6F0' }}>
              {s1.subheading}
            </p>
            <div
              className="mt-[0.8cqw] px-[3.2cqw] py-[1.1cqw] border"
              style={{ borderColor: '#E2B4B2', backgroundColor: 'rgba(72,21,30,0.65)', color: '#FDF8F0' }}
            >
              <span style={{ ...bodyStyle, fontSize: `${2.1 * scaleMod}cqw`, fontWeight: 600 }}>
                {s1.preOrderStart} · {s1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    // 8. THE GRAND BOUQUET — Full centerpiece bouquet anchored over quiet pedestal band
    case 'grand_bouquet':
      return (
        <div className="flex-1 w-full flex flex-col justify-between overflow-hidden px-[4.5cqw] py-[2.2cqw] gap-[2cqw]">
          <div className="flex-1 min-h-0 relative">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="grand_hundred_bouquet"
              colors={colors}
              roundedClass="rounded-sm"
              borderColor={colors.borderHairline}
            />
            <div
              className="absolute top-[2cqw] left-[2cqw] px-[2cqw] py-[0.8cqw]"
              style={{ backgroundColor: 'rgba(250,246,240,0.92)', border: `1px solid ${colors.metallicAccent}` }}
            >
              <span style={{ ...bodyStyle, fontSize: `${1.8 * scaleMod}cqw`, letterSpacing: '0.16em', color: colors.deepAccent, fontWeight: 700 }}>
                {s1.preOrderStart}
              </span>
            </div>
          </div>

          <div
            className="p-[2.6cqw] border flex items-center justify-between gap-[3cqw]"
            style={{ backgroundColor: colors.secondarySurface, borderColor: colors.metallicAccent }}
          >
            <div className="flex flex-col gap-[0.4cqw]">
              <h1 style={{ ...headingStyle, fontSize: `${6.0 * scaleMod}cqw`, color: colors.deepAccent }}>
                {s1.headline}
              </h1>
              <p style={{ ...bodyStyle, fontSize: `${2.15 * scaleMod}cqw`, color: colors.inkMuted }}>
                {s1.subheading}
              </p>
            </div>
            <div
              className="shrink-0 px-[2.4cqw] py-[1.4cqw]"
              style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}
            >
              <span style={{ ...bodyStyle, fontSize: `${1.95 * scaleMod}cqw`, fontWeight: 600 }}>
                {s1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    // 9. RED OBSESSION — Dramatic red-on-red floral composition
    case 'red_obsession':
      return (
        <div
          className="flex-1 w-full relative overflow-hidden flex flex-col justify-center items-center p-[5cqw]"
          style={{ backgroundColor: '#5D121B' }}
        >
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="red_obsession_roses"
              colors={colors}
              roundedClass="rounded-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, rgba(93,18,27,${Math.min(0.86, scrimAlpha + 0.25)}) 0%, rgba(56,10,16,${Math.min(0.9, scrimAlpha + 0.3)}) 100%)`,
              }}
            />
          </div>

          <div
            className="relative z-10 w-[86%] border p-[4.5cqw] flex flex-col items-center text-center gap-[1.8cqw]"
            style={{ borderColor: 'rgba(241,195,175,0.65)', backgroundColor: 'rgba(72,15,24,0.42)' }}
          >
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.26em', color: '#F1C3AF', fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${8.6 * scaleMod}cqw`, color: '#FDF8F0' }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${4.2 * scaleMod}cqw`, color: '#F1C3AF', letterSpacing: '0.14em' }}>
                {s1.subHeadline}
              </p>
            )}
            <p className="max-w-[88%]" style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: '#FAF6F0' }}>
              {s1.subheading}
            </p>
            <span style={{ ...bodyStyle, fontSize: `${2.15 * scaleMod}cqw`, fontWeight: 700, color: '#F1C3AF', letterSpacing: '0.1em' }}>
              {s1.preOrderStart} · {s1.ctaText}
            </span>
          </div>
        </div>
      );

    // 10. MODERN BOTANICAL — Studio rose photography layered with botanical engraving line art
    case 'modern_botanical':
      return (
        <div className="flex-1 w-full relative overflow-hidden grid grid-cols-12 gap-[2.8cqw] px-[5cqw] py-[2.8cqw] items-center">
          <div className="col-span-6 h-full min-h-0 relative">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="light_pink_white_roses"
              colors={colors}
              roundedClass="rounded-sm"
              borderColor={colors.borderHairline}
            />
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-[1.8cqw] pl-[1cqw] relative z-10">
            <div className="w-[10cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.18em', color: colors.inkMuted, fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${7.0 * scaleMod}cqw`, color: colors.deepAccent }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${3.5 * scaleMod}cqw`, color: colors.inkPrimary }}>
                {s1.subHeadline}
              </p>
            )}
            <p style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: colors.inkMuted }}>
              {s1.subheading}
            </p>
            <div className="pt-[1cqw] border-t" style={{ borderColor: colors.borderHairline }}>
              <span style={{ ...bodyStyle, fontSize: `${2.1 * scaleMod}cqw`, fontWeight: 600, color: colors.deepAccent }}>
                {s1.preOrderStart}
              </span>
            </div>
          </div>
        </div>
      );

    // 11. MINIMAL STATEMENT — Large commanding headline + generous negative space
    case 'minimal_statement':
      return (
        <div className="flex-1 w-full flex flex-col items-center justify-between px-[7cqw] py-[3.6cqw] text-center overflow-hidden">
          <div className="flex flex-col items-center gap-[1.2cqw]">
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.26em', color: colors.inkMuted }}>
              {s1.preOrderStart}
            </span>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${9.4 * scaleMod}cqw`, color: colors.deepAccent }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${3.6 * scaleMod}cqw`, letterSpacing: '0.14em', color: colors.inkMuted }}>
                {s1.subHeadline}
              </p>
            )}
          </div>

          <div className="w-[46cqw] flex-1 min-h-0 my-[1.8cqw]">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="roses_ivory_yellow"
              colors={colors}
              roundedClass="rounded-none"
              borderColor={colors.borderHairline}
            />
          </div>

          <div className="flex flex-col items-center gap-[0.8cqw] max-w-[78%]">
            <p style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: colors.inkPrimary }}>
              {s1.subheading}
            </p>
            <span style={{ ...bodyStyle, fontSize: `${2.05 * scaleMod}cqw`, fontWeight: 600, letterSpacing: '0.12em', color: colors.deepAccent, textTransform: 'uppercase' }}>
              {s1.ctaText}
            </span>
          </div>
        </div>
      );

    // 12. ART DIRECTION — Experimental staggered dual-plate gallery collage
    case 'art_direction':
      return (
        <div className="flex-1 w-full relative flex flex-col justify-between px-[4.8cqw] py-[2.5cqw] gap-[2cqw] overflow-hidden">
          <div className="flex items-start justify-between gap-[3cqw]">
            <h1 className="max-w-[70%]" style={{ ...headingStyle, fontSize: `${7.4 * scaleMod}cqw`, color: colors.deepAccent }}>
              {s1.headline}
            </h1>
            <div className="text-right">
              <span className="block font-mono" style={{ fontSize: `${2.2 * scaleMod}cqw`, color: colors.metallicAccent }}>
                N° 01
              </span>
              <span style={{ ...bodyStyle, fontSize: fsMicro, color: colors.inkMuted }}>
                {s1.preOrderStart}
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.4cqw] items-stretch">
            <div className="col-span-7 h-[92%] self-start">
              <FloralMediaFrame
                placement={placement}
                illustration={illustration}
                fallbackPhotoId="tulips_lilies"
                colors={colors}
                roundedClass="rounded-none"
                borderColor={colors.deepAccent}
              />
            </div>
            <div className="col-span-5 h-[78%] self-end flex flex-col gap-[1.5cqw]">
              <div className="flex-1 min-h-0">
                <FloralMediaFrame
                  placement={{
                    photoId: 'ribbon_babys_breath',
                    scale: 1,
                    posX: 50,
                    posY: 50,
                  }}
                  colors={colors}
                  roundedClass="rounded-none"
                  borderColor={colors.borderHairline}
                />
              </div>
              <p style={{ ...bodyStyle, fontSize: `${2.05 * scaleMod}cqw`, lineHeight: 1.4, color: colors.inkPrimary }}>
                {s1.subheading}
              </p>
            </div>
          </div>
        </div>
      );

    // 13. LUXURY INVITATION — Formal heirloom double-rule stationery frame
    case 'luxury_invitation':
      return (
        <div className="flex-1 w-full p-[3.8cqw] flex overflow-hidden">
          <div
            className="flex-1 w-full border p-[1.2cqw] flex"
            style={{ borderColor: colors.metallicAccent, backgroundColor: colors.secondarySurface }}
          >
            <div
              className="flex-1 w-full border px-[4.5cqw] py-[2.8cqw] flex flex-col items-center justify-between text-center gap-[1.5cqw]"
              style={{ borderColor: colors.borderHairline, backgroundColor: colors.primarySurface }}
            >
              <div className="flex flex-col items-center gap-[0.8cqw]">
                <GvMonogram colors={colors} sizeCqw={6.0} />
                <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.24em', color: colors.inkMuted, textTransform: 'uppercase' }}>
                  You Are Cordially Invited To Reserve
                </span>
              </div>

              <div className="flex flex-col items-center gap-[0.8cqw]">
                <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${7.4 * scaleMod}cqw`, color: colors.deepAccent }}>
                  {s1.headline}
                </h1>
                {s1.subHeadline && (
                  <p style={{ fontFamily: scriptFont, fontSize: `${4.8 * scaleMod}cqw`, color: colors.metallicAccent }}>
                    {s1.subHeadline}
                  </p>
                )}
              </div>

              <div className="w-[54cqw] flex-1 min-h-0">
                <FloralMediaFrame
                  placement={placement}
                  illustration={illustration}
                  fallbackPhotoId="light_pink_white_roses"
                  colors={colors}
                  roundedClass="rounded-t-[28cqw]"
                  borderColor={colors.metallicAccent}
                />
              </div>

              <div className="flex flex-col items-center gap-[0.5cqw]">
                <p style={{ ...bodyStyle, fontSize: `${2.15 * scaleMod}cqw`, color: colors.inkPrimary }}>
                  {s1.subheading}
                </p>
                <span style={{ ...bodyStyle, fontSize: `${2.05 * scaleMod}cqw`, fontWeight: 700, color: colors.deepAccent, letterSpacing: '0.08em' }}>
                  {s1.preOrderStart} · {s1.ctaText}
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    // 14. FULL-BLEED ROMANCE — Edge-to-edge soft floral imagery with balanced translucent scrim
    case 'full_bleed_romance':
      return (
        <div className="flex-1 w-full relative overflow-hidden flex flex-col justify-center items-center p-[6cqw]">
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="roses_blush_pink"
              colors={colors}
              roundedClass="rounded-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `rgba(46, 14, 20, ${Math.max(0.32, scrimAlpha * 0.88)})`,
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center gap-[2cqw]">
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.24em', color: '#F1C3AF', fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${9.2 * scaleMod}cqw`, color: '#FDF8F0' }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${4.0 * scaleMod}cqw`, color: '#E2B4B2' }}>
                {s1.subHeadline}
              </p>
            )}
            <p className="max-w-[84%]" style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: '#FAF6F0' }}>
              {s1.subheading}
            </p>
            <div className="mt-[1cqw] border-t border-b py-[1.2cqw] px-[4cqw]" style={{ borderColor: 'rgba(241,195,175,0.55)' }}>
              <span style={{ ...bodyStyle, fontSize: `${2.2 * scaleMod}cqw`, color: '#FDF8F0', fontWeight: 600 }}>
                {s1.preOrderStart} — {s1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    // 15. SCULPTURAL BLOOM — Layered depth arch + floating parchment plaque
    case 'sculptural_bloom':
      return (
        <div className="flex-1 w-full relative overflow-hidden px-[5cqw] py-[2.8cqw] flex flex-col justify-between items-center">
          <div className="w-[74%] flex-1 min-h-0 relative mt-[0.5cqw] mb-[5cqw]">
            <div
              className="absolute inset-0 translate-x-[2cqw] translate-y-[2cqw] rounded-t-[36cqw]"
              style={{ backgroundColor: colors.terracotta, opacity: 0.35 }}
            />
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="roses_blue_white"
              colors={colors}
              roundedClass="rounded-t-[36cqw]"
              borderColor={colors.metallicAccent}
              className="relative z-10 shadow-lg"
            />
          </div>

          <div
            className="w-[90%] -mt-[8cqw] relative z-20 p-[3cqw] border text-center flex flex-col items-center gap-[1cqw]"
            style={{
              backgroundColor: 'rgba(250, 246, 240, 0.96)',
              borderColor: colors.metallicAccent,
              boxShadow: '0 12px 32px rgba(46,14,20,0.16)',
            }}
          >
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${6.4 * scaleMod}cqw`, color: colors.deepAccent }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${3.3 * scaleMod}cqw`, color: colors.inkPrimary }}>
                {s1.subHeadline}
              </p>
            )}
            <p style={{ ...bodyStyle, fontSize: `${2.1 * scaleMod}cqw`, color: colors.inkMuted }}>
              {s1.subheading}
            </p>
            <span style={{ ...bodyStyle, fontSize: `${2.05 * scaleMod}cqw`, fontWeight: 700, color: colors.deepAccent }}>
              {s1.preOrderStart} · {s1.ctaText}
            </span>
          </div>
        </div>
      );

    // EXISTING 5 CURATED COMPOSITIONS (Preserved with upgraded typography controls & illustration layer compatibility)
    case 'split_gallery':
      return (
        <div className="flex-1 w-full flex flex-col justify-between overflow-hidden px-[4.5cqw] py-[2.5cqw] gap-[2.5cqw]">
          <div className="flex-1 grid grid-cols-12 gap-[3cqw] items-stretch min-h-0">
            <div className="col-span-6 h-full min-h-0">
              <FloralMediaFrame
                placement={placement}
                illustration={illustration}
                fallbackPhotoId="roses_crimson_velvet"
                colors={colors}
                roundedClass="rounded-sm"
                borderColor={colors.borderHairline}
              />
            </div>
            <div className="col-span-6 flex flex-col justify-center gap-[2cqw] text-left pl-[1cqw]">
              <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.18em', color: colors.terracotta === '#F1C3AF' ? colors.mutedAccent : colors.terracotta, fontWeight: 600 }}>
                {s1.eyebrow}
              </span>
              <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${7.0 * scaleMod}cqw`, color: colors.deepAccent }}>
                {s1.headline}
              </h1>
              {s1.subHeadline && (
                <p style={{ ...headingStyle, fontSize: `${3.8 * scaleMod}cqw`, color: colors.inkPrimary }}>
                  {s1.subHeadline}
                </p>
              )}
              <div className="w-[10cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
              <p style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: colors.inkMuted }}>
                {s1.subheading}
              </p>
              <div className="p-[2cqw] border rounded-sm" style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}>
                <p style={{ ...bodyStyle, fontSize: `${2.15 * scaleMod}cqw`, fontWeight: 600, color: colors.deepAccent }}>
                  {s1.preOrderStart}
                </p>
                <p style={{ ...bodyStyle, fontSize: fsMicro, color: colors.inkMuted, marginTop: '0.4cqw' }}>
                  {s1.ctaText}
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'botanical_frame':
      return (
        <div className="flex-1 w-full relative overflow-hidden flex items-center justify-center p-[4.5cqw]">
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="roses_crimson_velvet"
              colors={colors}
              roundedClass="rounded-none"
            />
            <div className="absolute inset-0" style={{ backgroundColor: `rgba(46, 14, 20, ${Math.max(0.32, scrimAlpha * 0.75)})` }} />
          </div>
          <div
            className="relative z-10 w-[86%] py-[5cqw] px-[5cqw] flex flex-col items-center text-center gap-[2cqw]"
            style={{
              backgroundColor: 'rgba(253, 248, 240, 0.94)',
              border: `1px solid ${colors.metallicAccent}`,
              boxShadow: '0 16px 40px rgba(46, 14, 20, 0.24)',
            }}
          >
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.2em', color: colors.inkMuted, fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: fsDisplay, color: colors.deepAccent }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${4.1 * scaleMod}cqw`, letterSpacing: '0.12em', color: colors.inkPrimary }}>
                {s1.subHeadline}
              </p>
            )}
            <div className="w-[14cqw] h-[1px]" style={{ backgroundColor: colors.metallicAccent }} />
            <p className="max-w-[92%]" style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: colors.inkPrimary }}>
              {s1.subheading}
            </p>
            <div className="mt-[1cqw] px-[3.5cqw] py-[1.4cqw] border" style={{ ...bodyStyle, borderColor: colors.deepAccent, color: colors.deepAccent, fontSize: `${2.15 * scaleMod}cqw`, fontWeight: 600 }}>
              {s1.preOrderStart} · {s1.ctaText}
            </div>
          </div>
        </div>
      );

    case 'atelier_arch':
      return (
        <div className="flex-1 w-full flex flex-col items-center justify-between px-[5.5cqw] py-[2.5cqw] gap-[2cqw] overflow-hidden">
          <div className="text-center flex flex-col items-center gap-[0.8cqw]">
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.2em', color: colors.inkMuted, fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${7.6 * scaleMod}cqw`, color: colors.deepAccent }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ fontFamily: scriptFont, fontSize: `${4.6 * scaleMod}cqw`, color: colors.metallicAccent }}>
                {s1.subHeadline}
              </p>
            )}
          </div>
          <div
            className="w-[68%] flex-1 min-h-0 overflow-hidden p-[0.8cqw]"
            style={{
              borderRadius: '35cqw 35cqw 2cqw 2cqw',
              border: `1.5px solid ${colors.metallicAccent}`,
              backgroundColor: colors.secondarySurface,
            }}
          >
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="tulips_lilies"
              colors={colors}
              className="rounded-b-sm"
              roundedClass="rounded-t-[34cqw]"
            />
          </div>
          <div className="text-center flex flex-col items-center gap-[0.8cqw] max-w-[88%]">
            <p style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.45, color: colors.inkPrimary }}>
              {s1.subheading}
            </p>
            <p style={{ ...bodyStyle, fontSize: `${2.15 * scaleMod}cqw`, fontWeight: 600, color: colors.deepAccent }}>
              {s1.preOrderStart} — {s1.ctaText}
            </p>
          </div>
        </div>
      );

    case 'minimal_broadsheet':
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[5.5cqw] py-[3cqw] gap-[2.5cqw] overflow-hidden">
          <div className="flex flex-col gap-[1.4cqw] text-left">
            <div className="flex items-center justify-between border-b pb-[1.2cqw]" style={{ borderColor: colors.borderHairline }}>
              <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.18em', color: colors.inkMuted, fontWeight: 600 }}>
                {s1.eyebrow}
              </span>
              <span style={{ ...bodyStyle, fontSize: fsMicro, color: colors.deepAccent, fontWeight: 600 }}>
                {s1.preOrderStart}
              </span>
            </div>
            <h1 className="text-balance" style={{ ...headingStyle, fontSize: `${8.0 * scaleMod}cqw`, color: colors.deepAccent }}>
              {s1.headline}
            </h1>
            {s1.subHeadline && (
              <p style={{ ...headingStyle, fontSize: `${3.6 * scaleMod}cqw`, letterSpacing: '0.12em', color: colors.inkPrimary }}>
                {s1.subHeadline}
              </p>
            )}
            <p style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.45, color: colors.inkMuted }}>
              {s1.subheading}
            </p>
          </div>
          <div className="flex-1 min-h-0 w-full relative">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="roses_blue_white"
              colors={colors}
              roundedClass="rounded-sm"
              borderColor={colors.borderHairline}
            />
          </div>
          <div className="flex items-center justify-between pt-[0.5cqw]">
            <span style={{ ...bodyStyle, fontSize: `${2.2 * scaleMod}cqw`, fontWeight: 600, color: colors.deepAccent }}>
              {s1.ctaText}
            </span>
            <span style={{ ...bodyStyle, fontSize: fsMicro, color: colors.inkMuted }}>
              {s1.preOrderEnd}
            </span>
          </div>
        </div>
      );

    case 'editorial_cover':
    default:
      return (
        <div className="flex-1 w-full relative overflow-hidden flex flex-col justify-end">
          <div className="absolute inset-0">
            <FloralMediaFrame
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="roses_crimson_velvet"
              colors={colors}
              roundedClass="rounded-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, rgba(46, 14, 20, ${Math.min(0.92, scrimAlpha + 0.34)}) 0%, rgba(46, 14, 20, ${scrimAlpha}) 48%, rgba(46, 14, 20, 0.08) 100%)`,
              }}
            />
          </div>
          <div className="relative z-10 px-[6cqw] pb-[4.5cqw] pt-[8cqw] flex flex-col items-center text-center gap-[1.8cqw]">
            <span style={{ ...bodyStyle, fontSize: fsMicro, letterSpacing: '0.22em', color: '#F1C3AF', fontWeight: 600 }}>
              {s1.eyebrow}
            </span>
            <div className="flex flex-col items-center gap-[0.5cqw]">
              <h1 className="text-balance tracking-wide" style={{ ...headingStyle, fontSize: fsDisplay, color: '#FDF8F0' }}>
                {s1.headline}
              </h1>
              {s1.subHeadline && (
                <p style={{ ...headingStyle, fontSize: `${4.5 * scaleMod}cqw`, letterSpacing: '0.16em', color: '#F1C3AF' }}>
                  {s1.subHeadline}
                </p>
              )}
            </div>
            <p className="max-w-[85%] text-balance" style={{ ...bodyStyle, fontSize: fsSub, lineHeight: 1.5, color: '#FAF6F0' }}>
              {s1.subheading}
            </p>
            <div
              className="w-full max-w-[78%] pt-[1.8cqw] mt-[0.5cqw] flex flex-col items-center gap-[0.8cqw]"
              style={{ borderTop: '1px solid rgba(241, 195, 175, 0.4)' }}
            >
              <span style={{ ...bodyStyle, fontSize: `${2.25 * scaleMod}cqw`, fontWeight: 600, letterSpacing: '0.06em', color: '#FDF8F0' }}>
                {s1.preOrderStart}
              </span>
              <span
                className="px-[3.5cqw] py-[1.2cqw] mt-[0.5cqw] border"
                style={{
                  ...bodyStyle,
                  fontSize: `${2.1 * scaleMod}cqw`,
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  borderColor: '#E2B4B2',
                  color: '#FDF8F0',
                  backgroundColor: 'rgba(93, 31, 40, 0.55)',
                }}
              >
                {s1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );
  }
};
