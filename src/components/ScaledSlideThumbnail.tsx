import React, { useEffect, useRef, useState } from 'react';
import {
  BrandAssetsState,
  BrandColors,
  CarouselData,
  SlideAspectRatio,
  StylePreferences,
} from '../types';
import { SlideRenderer } from './SlideRenderer';

interface ScaledSlideThumbnailProps {
  slideId?: number;
  data: CarouselData;
  preferences: StylePreferences;
  colors: BrandColors;
  brandAssets: BrandAssetsState;
  aspectRatio?: SlideAspectRatio;
  className?: string;
}

const BASE_RENDER_WIDTH = 440;

/**
 * Renders an authentic, sharply scaled SlideRenderer preview inside any card or grid container.
 * Uses ResizeObserver + GPU transform scaling so thumbnails depict actual campaign typography,
 * floral imagery, textures, and composition architecture—zero schematic boxes.
 */
export const ScaledSlideThumbnail: React.FC<ScaledSlideThumbnailProps> = ({
  slideId = 1,
  data,
  preferences,
  colors,
  brandAssets,
  aspectRatio = '4:5',
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [hostWidth, setHostWidth] = useState<number>(240);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w > 20) setHostWidth(w);
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const scale = hostWidth / BASE_RENDER_WIDTH;
  const aspectRatioClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : aspectRatio === '1:1'
      ? 'aspect-square'
      : 'aspect-[4/5]';

  return (
    <div
      ref={hostRef}
      className={`relative w-full overflow-hidden select-none pointer-events-none ${aspectRatioClass} ${className}`}
      style={{ backgroundColor: colors.primarySurface }}
    >
      <div
        style={{
          width: `${BASE_RENDER_WIDTH}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <SlideRenderer
          slideId={slideId}
          data={data}
          preferences={preferences}
          colors={colors}
          brandAssets={brandAssets}
          aspectRatio={aspectRatio}
        />
      </div>
    </div>
  );
};
