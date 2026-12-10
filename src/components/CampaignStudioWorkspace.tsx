import React, { useState } from 'react';
import { Calendar, Film, Sparkles } from 'lucide-react';
import {
  BrandAssetsState,
  BrandColors,
  CampaignPreset,
  CarouselData,
  SlideAspectRatio,
  StylePreferences,
} from '../types';
import { MotionStudio } from './MotionStudio';
import { SocialMediaCompanionSuite } from './SocialMediaCompanionSuite';

interface CampaignStudioWorkspaceProps {
  carouselData: CarouselData;
  preferences: StylePreferences;
  brandColors: BrandColors;
  brandAssets: BrandAssetsState;
  activePreset: CampaignPreset | null;
  activeSlide: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  slideCount: number;
  aspectRatio: SlideAspectRatio;
  onSelectSlide: (slideId: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
  onRequestUploadLogo: () => void;
  triggerNotification: (msg: string) => void;
}

export const CampaignStudioWorkspace: React.FC<CampaignStudioWorkspaceProps> = ({
  carouselData,
  preferences,
  brandColors,
  brandAssets,
  activePreset,
  activeSlide,
  slideCount,
  aspectRatio,
  onSelectSlide,
  onRequestUploadLogo,
  triggerNotification,
}) => {
  const [studioTab, setStudioTab] = useState<'motion' | 'companion'>('motion');

  return (
    <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* Studio Header & Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D9C2B6] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campaign Production Studio</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#5D1F28] mt-1">
            Motion Reels &amp; Social Publishing
          </h2>
          <p className="text-xs sm:text-sm text-[#6D4548] mt-1">
            Produce compressed 40-second promotional reels with piano soundtrack or build captions, hooks, and release calendars synced to your active campaign.
          </p>
        </div>

        <div className="flex items-center bg-[#F4EDE3] border border-[#D9C2B6] rounded-sm p-1 self-start">
          <button
            type="button"
            onClick={() => setStudioTab('motion')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xs text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              studioTab === 'motion'
                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                : 'text-[#5D1F28] hover:bg-white'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            40s Motion Studio
          </button>
          <button
            type="button"
            onClick={() => setStudioTab('companion')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xs text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              studioTab === 'companion'
                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                : 'text-[#5D1F28] hover:bg-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Social Captions &amp; Calendar
          </button>
        </div>
      </div>

      {/* Workspace Body */}
      {studioTab === 'motion' ? (
        <div className="rounded-md border border-[#D9C2B6] bg-white overflow-hidden shadow-xs">
          <MotionStudio
            brandAssets={brandAssets}
            preferences={preferences}
            brandColors={brandColors}
            carouselData={carouselData}
            triggerNotification={triggerNotification}
          />
        </div>
      ) : (
        <div className="rounded-md border border-[#D9C2B6] bg-white overflow-hidden shadow-xs">
          <SocialMediaCompanionSuite
            carouselData={carouselData}
            preferences={preferences}
            brandColors={brandColors}
            brandAssets={brandAssets}
            activePreset={activePreset}
            currentSlideId={activeSlide}
            slideCount={slideCount}
            onSelectSlide={onSelectSlide}
            triggerNotification={triggerNotification}
            aspectRatio={aspectRatio}
            onRequestUploadLogo={onRequestUploadLogo}
          />
        </div>
      )}
    </div>
  );
};
