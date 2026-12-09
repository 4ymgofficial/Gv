import React from 'react';
import {
  BrandColors,
  IllustrationPlacement,
  PhotoPlacement,
  Slide1Data,
  StylePreferences,
} from '../types';
import { getFloralPhoto } from '../data/floralPhotos';
import { getLargeFloralArtwork, resolveVectorId } from '../data/floralArtwork';
import { vectorFloralToDataUrl } from '../data/vectorFloralArt';
import { FloralIllustrationGraphic } from '../data/floralIllustrations';
import { GvMonogram } from './BrandIdentity';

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
  const syncVectorUrl = React.useMemo(() => {
    if (customDataUrl || !asset) return '';
    return vectorFloralToDataUrl(resolveVectorId(asset.id), colors, false);
  }, [asset, customDataUrl, colors]);

  const [resolvedCustomUrl, setResolvedCustomUrl] = React.useState<string>(() => customDataUrl || '');

  React.useEffect(() => {
    let active = true;
    if (!customDataUrl) {
      setResolvedCustomUrl('');
      return;
    }
    setResolvedCustomUrl(customDataUrl);
    import('../utils/artworkCutout').then(({ processIsolatedArtworkToTransparentPng }) => {
      processIsolatedArtworkToTransparentPng(customDataUrl, asset?.edgeCutoutTolerance ?? 36, true).then((url) => {
        if (active && url) setResolvedCustomUrl(url);
      });
    });
    return () => {
      active = false;
    };
  }, [asset, customDataUrl]);

  const pngUrl = customDataUrl ? resolvedCustomUrl : syncVectorUrl || asset?.rawSrc || '';

  if (!pngUrl) return null;
  return (
    <img
      src={pngUrl}
      alt={alt || asset?.title || 'Editorial botanical vector artwork'}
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

  const imgSrc =
    placement?.photoId === 'custom' && placement.customDataUrl
      ? placement.customDataUrl
      : libraryPhoto.src;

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
      {hasError || !imgSrc ? (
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
          src={imgSrc}
          alt={libraryPhoto.alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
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
}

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
}) => {
  const archetype = preferences.layoutArchetype || 'editorial_luxury';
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
