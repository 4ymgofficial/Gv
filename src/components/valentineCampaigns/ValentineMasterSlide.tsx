import React from 'react';
import {
  resolveMasterValentineArchetypeId,
  ValentineMasterArchetypeId,
} from '../../data/curatedTemplates';
import {
  renderDesign01CoutureCampaign,
  renderDesign02BotanicalArtHouse,
  renderDesign03CrimsonEditorial,
  renderDesign04ModernMinimalist,
  renderDesign05RomanticGarden,
} from './Designs01to05';
import {
  renderDesign06SculpturalFloral,
  renderDesign07ArtMagazine,
  renderDesign08TuscanSunset,
  renderDesign09StillLifeAtelier,
  renderDesign10StatementCollection,
} from './Designs06to10';
import { ValentineSlideProps } from './shared';

export function renderValentineMasterSlide(props: ValentineSlideProps): React.ReactNode {
  const designId = resolveMasterValentineArchetypeId(props.designId);
  const nextProps = { ...props, designId };

  switch (designId) {
    case 'val_01_couture_campaign':
      return renderDesign01CoutureCampaign(nextProps);
    case 'val_02_botanical_arthouse':
      return renderDesign02BotanicalArtHouse(nextProps);
    case 'val_03_crimson_editorial':
      return renderDesign03CrimsonEditorial(nextProps);
    case 'val_04_modern_minimalist':
      return renderDesign04ModernMinimalist(nextProps);
    case 'val_05_romantic_garden':
      return renderDesign05RomanticGarden(nextProps);
    case 'val_06_sculptural_floral':
      return renderDesign06SculpturalFloral(nextProps);
    case 'val_07_art_magazine':
      return renderDesign07ArtMagazine(nextProps);
    case 'val_08_tuscan_sunset':
      return renderDesign08TuscanSunset(nextProps);
    case 'val_09_still_life_atelier':
      return renderDesign09StillLifeAtelier(nextProps);
    case 'val_10_statement_collection':
      return renderDesign10StatementCollection(nextProps);
    default:
      return renderDesign01CoutureCampaign(nextProps);
  }
}

export function isValentineSlideDarkSurface(
  rawDesignId: string | undefined,
  slideId: number
): boolean {
  const designId: ValentineMasterArchetypeId = resolveMasterValentineArchetypeId(rawDesignId);
  switch (designId) {
    case 'val_01_couture_campaign':
      return slideId === 1 || slideId === 4 || slideId === 6 || slideId === 7;
    case 'val_03_crimson_editorial':
      return slideId >= 1 && slideId <= 6;
    case 'val_05_romantic_garden':
      return slideId === 6;
    case 'val_06_sculptural_floral':
      return slideId === 6;
    case 'val_07_art_magazine':
      return slideId === 6;
    case 'val_08_tuscan_sunset':
      return slideId === 1 || slideId === 3 || slideId === 5 || slideId === 6;
    case 'val_10_statement_collection':
      return slideId === 1 || slideId === 3 || slideId === 5 || slideId === 6;
    default:
      return false;
  }
}
