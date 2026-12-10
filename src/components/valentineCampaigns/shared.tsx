import React from 'react';
import {
  BrandColors,
  CarouselData,
  IllustrationPlacement,
  PhotoPlacement,
  RoseMenuTier,
  StylePreferences,
} from '../../types';
import { ValentineMasterArchetypeId } from '../../data/curatedTemplates';
import { FloralMediaFrame, LargeArtworkImg } from '../CoverCompositions';

export const COLOR_SWATCH_HEX: Record<string, string> = {
  Red: '#8E1B24',
  Pink: '#D47B8B',
  'Light Pink': '#F0C7CF',
  Yellow: '#E8C56E',
  White: '#FBF8F1',
  Blue: '#24478F',
};

export const DEFAULT_TIERS: RoseMenuTier[] = [
  { id: 't25', stemCount: '25 Roses', colorRule: 'Custom colour option · Hand-tied wrap', price: '' },
  { id: 't50', stemCount: '50 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
  { id: 't75', stemCount: '75 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
  { id: 't100', stemCount: '100 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
  { id: 't125', stemCount: '125 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
  { id: 't150', stemCount: '150 Roses', colorRule: 'Grand atelier wrap + complimentary ribbon', price: '' },
  { id: 't175', stemCount: '175 Roses', colorRule: 'Grand atelier wrap + complimentary ribbon', price: '' },
  { id: 't200', stemCount: '200 Roses', colorRule: 'Grand showcase dome + complimentary ribbon', price: '' },
];

export interface ValentineSlideProps {
  slideId: number;
  designId: ValentineMasterArchetypeId;
  data: CarouselData;
  preferences: StylePreferences;
  colors: BrandColors;
  headingFont: string;
  bodyFont: string;
  scriptFont: string;
  headingStyle: React.CSSProperties;
  bodyWeight: number;
  contentScale: number;
  scaleMod: number;
  scrimAlpha: number;
  placement?: PhotoPlacement;
  secondaryPlacement?: PhotoPlacement;
  illustration?: IllustrationPlacement;
  renderNumberBadge: (idx: number, compact?: boolean) => React.ReactNode;
}

export function getTiers(data: CarouselData): RoseMenuTier[] {
  return data.slide2.roseTiers && data.slide2.roseTiers.length > 0
    ? data.slide2.roseTiers
    : DEFAULT_TIERS;
}

export function getRoseColors(data: CarouselData): string[] {
  return data.slide2.roseColors && data.slide2.roseColors.length > 0
    ? data.slide2.roseColors
    : ['Red', 'Pink', 'Light Pink', 'Yellow', 'White', 'Blue'];
}

export function getAddOns(data: CarouselData) {
  return data.slide3.addOns && data.slide3.addOns.length > 0
    ? data.slide3.addOns
    : [
        {
          id: 'addon_ribbon',
          name: 'Personalized ribbon',
          price: '$10',
          detail: 'Satin keepsake ribbon printed with your personal message',
        },
        {
          id: 'addon_babys_breath',
          name: "Baby's breath letters or numbers",
          price: '$15 each',
          detail: 'Delicate white gypsophila initials or milestone numerals',
        },
      ];
}

export const PriceSlot: React.FC<{
  price: string;
  colors: BrandColors;
  fontFamily: string;
  sizeCqw: number;
  onDark?: boolean;
}> = ({ price, colors, fontFamily, sizeCqw, onDark = false }) => {
  const trimmed = price.trim();
  if (trimmed) {
    return (
      <span
        className="shrink-0 tabular-nums font-bold"
        style={{
          fontFamily,
          fontSize: `${sizeCqw}cqw`,
          color: onDark ? '#F1C3AF' : colors.deepAccent,
        }}
      >
        {trimmed}
      </span>
    );
  }
  return (
    <span
      aria-label="Custom price space"
      className="shrink-0 inline-block border-b border-dashed"
      style={{
        width: `${sizeCqw * 2.8}cqw`,
        height: `${sizeCqw * 0.65}cqw`,
        borderColor: onDark ? 'rgba(241, 195, 175, 0.55)' : colors.borderHairline,
      }}
    />
  );
};

export const SwatchRow: React.FC<{
  roseColors: string[];
  bodyFont: string;
  textColor: string;
  borderColor: string;
  scale: number;
  compact?: boolean;
}> = ({ roseColors, bodyFont, textColor, borderColor, scale, compact = false }) => (
  <div className={`flex flex-wrap items-center ${compact ? 'gap-x-[1.4cqw] gap-y-[0.5cqw]' : 'gap-x-[1.8cqw] gap-y-[0.7cqw]'}`}>
    {roseColors.map((name) => (
      <span key={name} className="inline-flex items-center gap-[0.55cqw]">
        <span
          className="rounded-full border shrink-0"
          style={{
            width: `${(compact ? 1.45 : 1.75) * scale}cqw`,
            height: `${(compact ? 1.45 : 1.75) * scale}cqw`,
            backgroundColor: COLOR_SWATCH_HEX[name] || '#E2B4B2',
            borderColor,
          }}
        />
        <span
          style={{
            fontFamily: bodyFont,
            fontSize: `${(compact ? 1.68 : 1.9) * scale}cqw`,
            color: textColor,
            fontWeight: 500,
          }}
        >
          {name}
        </span>
      </span>
    ))}
  </div>
);

export const FramedPhoto: React.FC<{
  placement?: PhotoPlacement;
  illustration?: IllustrationPlacement;
  fallbackPhotoId: string;
  colors: BrandColors;
  className?: string;
  roundedClass?: string;
  borderColor?: string;
}> = ({
  placement,
  illustration,
  fallbackPhotoId,
  colors,
  className = '',
  roundedClass = 'rounded-none',
  borderColor,
}) => (
  <FloralMediaFrame
    placement={placement}
    illustration={illustration}
    fallbackPhotoId={fallbackPhotoId}
    colors={colors}
    className={className}
    roundedClass={roundedClass}
    borderColor={borderColor}
  />
);

export const PainterlyPlate: React.FC<{
  artworkId: string;
  colors: BrandColors;
  className?: string;
}> = ({ artworkId, colors, className = 'w-full h-full object-contain' }) => (
  <LargeArtworkImg artworkId={artworkId} colors={colors} className={className} />
);
