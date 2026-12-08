import React from 'react';
import { CarouselData, StylePreferences, BrandColors } from '../types';
import * as Vectors from './FloralVectors';

interface SlideRendererProps {
  slideId: number;
  data: CarouselData;
  preferences: StylePreferences;
  colors: BrandColors;
  aspectRatio: '1:1' | '4:5';
  className?: string;
  isHighRes?: boolean;
}

// Helper to generate consistent seeded gold flecks
const getSeededFlecks = (count: number) => {
  const flecks = [];
  let x = 98765;
  const pseudoRandom = () => {
    const s = Math.sin(x++) * 10000;
    return s - Math.floor(s);
  };
  for (let i = 0; i < count; i++) {
    flecks.push({
      top: `${pseudoRandom() * 88 + 6}%`,
      left: `${pseudoRandom() * 88 + 6}%`,
      size: `${pseudoRandom() * 5 + 3}px`,
      opacity: pseudoRandom() * 0.75 + 0.25,
      rotate: `${pseudoRandom() * 360}deg`,
    });
  }
  return flecks;
};

// Seeded flecks for each slide
const flecksBySlide = {
  1: getSeededFlecks(16),
  2: getSeededFlecks(14),
  3: getSeededFlecks(15),
  4: getSeededFlecks(20),
  5: getSeededFlecks(18),
  6: getSeededFlecks(16),
};

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slideId,
  data,
  preferences,
  colors,
  aspectRatio,
  className = '',
  isHighRes = false,
}) => {
  // Map font type keys to exact font-family CSS properties for all 20 typography presets
  const getScriptFontStyle = (): React.CSSProperties => {
    switch (preferences.scriptFont) {
      case 'allura': return { fontFamily: '"Allura", cursive' };
      case 'pinyon': return { fontFamily: '"Pinyon Script", cursive' };
      case 'alex': return { fontFamily: '"Alex Brush", cursive' };
      case 'tangerine': return { fontFamily: '"Tangerine", cursive' };
      case 'parisienne': return { fontFamily: '"Parisienne", cursive' };
      case 'italianno': return { fontFamily: '"Italianno", cursive' };
      case 'sacramento': return { fontFamily: '"Sacramento", cursive' };
      case 'whisper': return { fontFamily: '"Whisper", cursive' };
      default: return { fontFamily: '"Great Vibes", cursive' };
    }
  };

  const getSerifFontStyle = (): React.CSSProperties => {
    switch (preferences.serifFont) {
      case 'cormorant': return { fontFamily: '"Cormorant Garamond", serif' };
      case 'cinzel': return { fontFamily: '"Cinzel", serif' };
      case 'prata': return { fontFamily: '"Prata", serif' };
      case 'bodoni': return { fontFamily: '"Bodoni Moda", serif' };
      case 'marcellus': return { fontFamily: '"Marcellus", serif' };
      case 'lora': return { fontFamily: '"Lora", serif' };
      default: return { fontFamily: '"Playfair Display", serif' };
    }
  };

  const getSansFontStyle = (): React.CSSProperties => {
    switch (preferences.sansFont) {
      case 'poppins': return { fontFamily: '"Poppins", sans-serif' };
      case 'montserrat': return { fontFamily: '"Montserrat", sans-serif' };
      case 'tenor': return { fontFamily: '"Tenor Sans", sans-serif' };
      case 'jakarta': return { fontFamily: '"Plus Jakarta Sans", sans-serif' };
      default: return { fontFamily: '"DM Sans", sans-serif' };
    }
  };

  const getScriptFontClass = () => {
    switch (preferences.scriptFont) {
      case 'allura': return 'font-allura';
      case 'pinyon': return 'font-pinyon';
      case 'alex': return 'font-alex';
      default: return 'font-script';
    }
  };

  const getSerifFontClass = () => {
    return preferences.serifFont === 'cormorant' ? 'font-cormorant' : 'font-serif';
  };

  const getSansFontClass = () => {
    return preferences.sansFont === 'poppins' ? 'font-poppins' : 'font-sans';
  };

  const scriptStyle = getScriptFontStyle();
  const serifStyle = getSerifFontStyle();
  const sansStyle = getSansFontStyle();

  const scriptFont = getScriptFontClass();
  const serifFont = getSerifFontClass();
  const sansFont = getSansFontClass();

  // Dynamic font sizing formula to ensure excellent legibility in previews & high-res exports alike!
  // Uses pure container query (cqw) units so everything is 100% vector-proportional.
  // In square mode (1:1), vertical height is 80% of portrait (4:5 height), so font sizes and spacing adjust to fit 100% smoothly without overflow.
  const isSquare = aspectRatio === '1:1';
  const fsTitle = isSquare ? '8.4cqw' : '10.2cqw';
  const fsSectionHeader = isSquare ? '6.4cqw' : '7.8cqw';
  const fsCardTitle = isSquare ? '3.2cqw' : '3.8cqw';
  const fsBodyText = isSquare ? '2.7cqw' : '3.2cqw';
  const fsLabelText = isSquare ? '2.5cqw' : '2.9cqw';
  const fsPreorderTitle = isSquare ? '2.0cqw' : '2.3cqw';
  const fsPreorderDates = isSquare ? '2.3cqw' : '2.7cqw';
  const fsFooterText = isSquare ? '3.3cqw' : '4.0cqw';

  // Active theme layout token calculations
  const currentThemeId = preferences.themeId || 'pressed_rose';

  const getThemeCardStyles = () => {
    switch (currentThemeId) {
      case 'velvet_berry':
        return {
          bg: colors.cardBgOverride || '#382032',
          borderColor: colors.borderOverride || '#E8C5A5',
          borderWidth: '2px',
          borderRadius: '2.5cqw',
          boxShadow: `0 8px 24px rgba(232, 197, 165, 0.25)`,
        };
      case 'terracotta_leaf':
        return {
          bg: colors.cream,
          borderColor: colors.terracotta,
          borderWidth: '2px',
          borderRadius: '3.5cqw 3.5cqw 1.2cqw 1.2cqw',
          boxShadow: `0 6px 18px rgba(199, 110, 91, 0.18)`,
        };
      case 'sage_minimalist':
        return {
          bg: 'rgba(255, 255, 255, 0.9)',
          borderColor: `${colors.sage}90`,
          borderWidth: '1.5px',
          borderRadius: '2cqw',
          boxShadow: `0 4px 16px rgba(31, 51, 43, 0.08)`,
        };
      case 'charcoal_ink':
        return {
          bg: colors.offwhite,
          borderColor: '#1A1A1A',
          borderWidth: '2px',
          borderRadius: '0px',
          boxShadow: `0 4px 12px rgba(0, 0, 0, 0.1)`,
        };
      case 'pressed_rose':
      default:
        return {
          bg: colors.cream,
          borderColor: colors.blush,
          borderWidth: '1.5px',
          borderRadius: '2.5cqw',
          boxShadow: `0 6px 14px rgba(139, 94, 87, ${(preferences.shadowOpacity * 0.8) / 1000})`,
        };
    }
  };

  const renderThemeHeaderEmblem = () => {
    switch (currentThemeId) {
      case 'velvet_berry':
        return (
          <div className="flex flex-col items-center mb-[1cqw]">
            <Vectors.CrownSeal colors={colors} scale={0.55} />
          </div>
        );
      case 'terracotta_leaf':
        return (
          <div className="flex flex-col items-center mb-[1cqw]">
            <Vectors.TuscanArch colors={colors} scale={0.55} />
          </div>
        );
      case 'charcoal_ink':
        return (
          <div className="px-[3cqw] py-[0.5cqw] border-y-2 border-black font-mono tracking-[0.25em] text-[2cqw] uppercase font-bold mb-[1cqw]">
            ATELIER N°01
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center mb-[1cqw]">
            <Vectors.WaxSealBadge colors={colors} scale={0.5} />
          </div>
        );
    }
  };

  const renderThemeCornerAccents = () => {
    if (currentThemeId === 'velvet_berry') {
      return (
        <div className="absolute inset-0 pointer-events-none z-26">
          <div className="absolute top-[4.5cqw] left-[4.5cqw]">
            <Vectors.CornerFiligree colors={colors} scale={0.4} />
          </div>
          <div className="absolute top-[4.5cqw] right-[4.5cqw] transform scale-x-[-1]">
            <Vectors.CornerFiligree colors={colors} scale={0.4} />
          </div>
          <div className="absolute bottom-[4.5cqw] left-[4.5cqw] transform scale-y-[-1]">
            <Vectors.CornerFiligree colors={colors} scale={0.4} />
          </div>
          <div className="absolute bottom-[4.5cqw] right-[4.5cqw] transform rotate-180">
            <Vectors.CornerFiligree colors={colors} scale={0.4} />
          </div>
        </div>
      );
    }
    return null;
  };

  const renderAtelierWaxSeal = () => {
    if (!preferences.waxSeal || preferences.waxSeal === 'none') return null;
    return (
      <div className="absolute top-[4.5cqw] right-[4.5cqw] z-30 pointer-events-none drop-shadow-md">
        {preferences.waxSeal === 'botanical_rose' && (
          <Vectors.WaxSealBadge colors={colors} scale={0.55} />
        )}
        {preferences.waxSeal === 'atelier_monogram' && (
          <Vectors.WaxSealBadge colors={colors} scale={0.55} text={preferences.atelierMonogram || 'GV'} />
        )}
        {preferences.waxSeal === 'gold_crown' && (
          <Vectors.CrownSeal colors={colors} scale={0.65} />
        )}
        {preferences.waxSeal === 'vintage_fleur' && (
          <div className="w-[12cqw] h-[12cqw] rounded-full bg-brand-terracotta border-2 border-brand-cocoa flex items-center justify-center shadow-lg">
            <Vectors.FleurDeLis colors={colors} scale={0.5} />
          </div>
        )}
        {preferences.waxSeal === 'sage_leaf' && (
          <div className="w-[12cqw] h-[12cqw] rounded-full bg-brand-sage border-2 border-brand-cocoa flex items-center justify-center shadow-lg">
            <Vectors.EucalyptusBranch colors={colors} scale={0.35} />
          </div>
        )}
      </div>
    );
  };

  const renderAtelierRibbonTie = () => {
    if (!preferences.ribbonTie || preferences.ribbonTie === 'none') return null;
    return (
      <div className="absolute top-[1.5cqw] left-1/2 -translate-x-1/2 z-30 pointer-events-none drop-shadow-md">
        {preferences.ribbonTie === 'double_satin_bow' && (
          <Vectors.SilkRibbon colors={colors} scale={0.75} />
        )}
        {preferences.ribbonTie === 'raw_edge_chiffon' && (
          <div className="flex items-center gap-1 bg-white/70 px-3 py-0.5 rounded-full border border-brand-blush/50 shadow-xs backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-rose" />
            <span className="text-[1.8cqw] font-serif italic text-brand-cocoa tracking-wider">Hand-Dyed Chiffon Ribbon</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-rose" />
          </div>
        )}
        {preferences.ribbonTie === 'gold_thread_lace' && (
          <div className="w-[20cqw] h-[1.2cqw] border-y border-dashed border-amber-400 bg-amber-100/40" />
        )}
      </div>
    );
  };

  const renderAtelierCornerMotifs = () => {
    if (preferences.cornerMotif && preferences.cornerMotif !== 'none') {
      return (
        <div className="absolute inset-0 pointer-events-none z-26">
          {preferences.cornerMotif === 'gold_filigree' && (
            <>
              <div className="absolute top-[4.5cqw] left-[4.5cqw]"><Vectors.CornerFiligree colors={colors} scale={0.4} /></div>
              <div className="absolute top-[4.5cqw] right-[4.5cqw] scale-x-[-1]"><Vectors.CornerFiligree colors={colors} scale={0.4} /></div>
              <div className="absolute bottom-[4.5cqw] left-[4.5cqw] scale-y-[-1]"><Vectors.CornerFiligree colors={colors} scale={0.4} /></div>
              <div className="absolute bottom-[4.5cqw] right-[4.5cqw] rotate-180"><Vectors.CornerFiligree colors={colors} scale={0.4} /></div>
            </>
          )}
          {preferences.cornerMotif === 'rose_peony' && (
            <>
              <div className="absolute top-[4.5cqw] left-[4.5cqw] opacity-80"><Vectors.ElegantRose colors={colors} scale={0.3} /></div>
              <div className="absolute top-[4.5cqw] right-[4.5cqw] opacity-80 scale-x-[-1]"><Vectors.ElegantPeony colors={colors} scale={0.3} /></div>
            </>
          )}
          {preferences.cornerMotif === 'eucalyptus_wild' && (
            <>
              <div className="absolute top-[3cqw] left-[3cqw] opacity-75 -rotate-45"><Vectors.EucalyptusBranch colors={colors} scale={0.4} /></div>
              <div className="absolute top-[3cqw] right-[3cqw] opacity-75 rotate-45 scale-x-[-1]"><Vectors.EucalyptusBranch colors={colors} scale={0.4} /></div>
            </>
          )}
          {preferences.cornerMotif === 'tuscan_arch' && (
            <div className="absolute top-[3.5cqw] left-1/2 -translate-x-1/2 opacity-70">
              <Vectors.TuscanArch colors={colors} scale={0.5} />
            </div>
          )}
        </div>
      );
    }
    return renderThemeCornerAccents();
  };

  // Common watercolor wash background layers with enhanced painterly blends
  const renderWatercolorWashes = (id: number) => {
    const opacity = preferences.watercolorOpacity / 100;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ opacity }}>
        {id === 1 && (
          <>
            {/* Ambient Blush background */}
            <div
              className="absolute rounded-full blur-[110px] w-[65%] h-[60%] -left-[15%] top-[5%]"
              style={{ backgroundColor: colors.watercolor }}
            />
            {/* Mint Green blend */}
            <div
              className="absolute rounded-full blur-[110px] w-[60%] h-[55%] -right-[10%] bottom-[10%]"
              style={{ backgroundColor: colors.seafoam }}
            />
            {/* Soft Warm Yellow highlight for sun-drenched editorial feel */}
            <div
              className="absolute rounded-full blur-[90px] w-[35%] h-[35%] left-[35%] top-[30%]"
              style={{ backgroundColor: colors.butter }}
            />
          </>
        )}
        {id === 2 && (
          <>
            <div
              className="absolute rounded-full blur-[130px] w-[70%] h-[50%] -left-[15%] top-[25%]"
              style={{ backgroundColor: colors.watercolor }}
            />
            <div
              className="absolute rounded-full blur-[120px] w-[60%] h-[55%] -right-[15%] bottom-[5%]"
              style={{ backgroundColor: colors.seafoam }}
            />
          </>
        )}
        {id === 3 && (
          <>
            <div
              className="absolute rounded-full blur-[110px] w-[50%] h-[50%] left-[25%] -top-[12%]"
              style={{ backgroundColor: colors.butter }}
            />
            <div
              className="absolute rounded-full blur-[100px] w-[50%] h-[50%] -left-[8%] bottom-[8%]"
              style={{ backgroundColor: colors.watercolor }}
            />
            <div
              className="absolute rounded-full blur-[100px] w-[50%] h-[50%] -right-[8%] bottom-[8%]"
              style={{ backgroundColor: colors.seafoam }}
            />
          </>
        )}
        {id === 4 && (
          <>
            <div
              className="absolute rounded-full blur-[100px] w-[55%] h-[45%] -left-[10%] -top-[5%]"
              style={{ backgroundColor: colors.watercolor }}
            />
            <div
              className="absolute rounded-full blur-[110px] w-[60%] h-[50%] -left-[15%] top-[35%]"
              style={{ backgroundColor: colors.seafoam }}
            />
            <div
              className="absolute rounded-full blur-[100px] w-[50%] h-[50%] -right-[8%] bottom-[8%]"
              style={{ backgroundColor: colors.butter }}
            />
          </>
        )}
        {(id === 5 || id === 6) && (
          <>
            <div
              className="absolute rounded-full blur-[110px] w-[55%] h-[45%] -left-[10%] top-[10%]"
              style={{ backgroundColor: colors.watercolor }}
            />
            <div
              className="absolute rounded-full blur-[110px] w-[60%] h-[50%] -right-[15%] bottom-[10%]"
              style={{ backgroundColor: colors.seafoam }}
            />
          </>
        )}
      </div>
    );
  };

  // Render gold flecks as organic scattered flakes
  const renderGoldFlecks = (id: number) => {
    const flecks = flecksBySlide[id as 1 | 2 | 3 | 4] || [];
    const densityLimit = Math.min(flecks.length, preferences.goldFlecksDensity);
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {flecks.slice(0, densityLimit).map((fleck, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: fleck.top,
              left: fleck.left,
              width: fleck.size,
              height: fleck.size,
              backgroundColor: colors.butter,
              opacity: fleck.opacity * 0.9,
              boxShadow: `0 0 6px ${colors.butter}, inset 0 0 2px ${colors.terracotta}`,
              transform: `rotate(${fleck.rotate}) skew(8deg, 8deg)`,
              borderRadius: '2px 4px 1px 5px',
            }}
          />
        ))}
      </div>
    );
  };

  // Border Styles - Luxury Dual Frame (Solid Inset + Fine Outer Guide)
  const borderStyle = {
    borderColor: colors.blush,
    borderWidth: `${preferences.borderWidth}px`,
  };

  const innerDottedStyle = {
    borderColor: `${colors.cocoa}25`,
    borderWidth: '1px',
    borderStyle: 'dashed' as const,
  };

  // Render Inner Slide Elements
  const renderSlideContent = () => {
    switch (slideId) {
      case 1: {
        const s1 = data.slide1;
        return (
          <div className={`w-full h-full flex flex-col justify-between items-center relative text-center select-none z-10 ${isSquare ? 'p-[4.5cqw]' : 'p-[7cqw]'}`}>
            {/* Top Header Group */}
            <div className={`flex flex-col items-center ${isSquare ? 'mt-[1cqw]' : 'mt-[3cqw]'}`}>
              <h1
                className={`${scriptFont} leading-none mb-[1cqw] select-none tracking-normal`}
                style={{ ...scriptStyle, color: colors.cocoa, fontSize: fsTitle }}
                id="slide1-headline"
              >
                {s1.headline}
              </h1>
              {/* Decorative mini leaf sprig under title */}
              <div className="flex items-center gap-[2cqw] mb-[0.8cqw]">
                <div className="h-[1px] w-[5cqw]" style={{ backgroundColor: colors.rose }} />
                <Vectors.PressedDaisy colors={colors} scale={isSquare ? 0.25 : 0.3} />
                <div className="h-[1px] w-[5cqw]" style={{ backgroundColor: colors.rose }} />
              </div>
              <p
                className={`${serifFont} tracking-widest uppercase font-medium`}
                style={{ ...serifStyle, color: colors.cocoa, fontSize: fsBodyText }}
                id="slide1-subheading"
              >
                {s1.subheading}
              </p>
            </div>

            {/* Central Bouquet - Highly curated with customizable flower design */}
            <div className="my-auto flex justify-center items-center relative z-10 transform hover:scale-[1.03] transition-transform duration-500" id="slide1-flower-centerpiece">
              <Vectors.FlowerCenterpiece colors={colors} scale={isSquare ? 0.72 : 0.9} design={preferences.flowerDesign || 'luxury_bouquet'} />
              
              {/* Artistic floating rose petals for luxury editorial depth */}
              <div className="absolute -left-[12cqw] top-[6cqw] opacity-40 rotate-[15deg]">
                <Vectors.ElegantRose colors={colors} scale={isSquare ? 0.2 : 0.25} />
              </div>
              <div className="absolute -right-[10cqw] bottom-[4cqw] opacity-35 rotate-[-25deg]">
                <Vectors.ElegantPeony colors={colors} scale={isSquare ? 0.2 : 0.25} />
              </div>
            </div>

            {/* Bottom Group (Dates & Footer) */}
            <div className={`flex flex-col items-center w-full ${isSquare ? 'mb-[1cqw] gap-[1.5cqw]' : 'mb-[2cqw] gap-[2.5cqw]'}`}>
              {/* Campaign Pre-Order Info Box */}
              <div
                className={`${sansFont} ${isSquare ? 'py-[1.2cqw] px-[4cqw] rounded-[1.5cqw]' : 'py-[1.8cqw] px-[5cqw] rounded-[2cqw]'} flex flex-col gap-[0.3cqw] items-center bg-[rgba(255,253,248,0.85)] backdrop-blur-md shadow-sm border border-brand-rose/20`}
                style={{
                  boxShadow: `0 4px 12px rgba(139, 94, 87, 0.06)`,
                }}
                id="slide1-preorder"
              >
                <span 
                  className="font-bold tracking-widest uppercase text-brand-terracotta"
                  style={{ fontSize: fsPreorderTitle }}
                >
                  Campaign Pre-Orders Only
                </span>
                <div 
                  className="flex gap-[3cqw] font-semibold text-brand-cocoa"
                  style={{ fontSize: fsPreorderDates }}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.rose }} />
                    {s1.preOrderStart}
                  </span>
                  <span className="opacity-40">|</span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.sage }} />
                    {s1.preOrderEnd}
                  </span>
                </div>
              </div>

              {/* Footer Instagram handle */}
              <p
                className={`${scriptFont} tracking-wide hover:scale-105 transition-all`}
                style={{ color: colors.cocoa, fontSize: fsFooterText }}
                id="slide1-footer"
              >
                {s1.footer}
              </p>
            </div>

            {/* Framing Botanical Accent Overlays (Elegant and responsive) */}
            <div className="absolute left-[2cqw] top-[26%] -translate-x-1/4 opacity-60">
              <Vectors.EucalyptusBranch colors={colors} scale={0.45} />
            </div>
            <div className="absolute right-[2cqw] top-[28%] translate-x-1/4 opacity-65">
              <Vectors.ElegantPeony colors={colors} scale={0.4} />
            </div>
          </div>
        );
      }

      case 2: {
        const s2 = data.slide2;
        const renderStepIcon = (iconType: string) => {
          const stroke = colors.cocoa;
          return (
            <div style={{ width: '4.5cqw', height: '4.5cqw' }} className="flex items-center justify-center text-brand-cocoa">
              {iconType === 'document' && (
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round" />
                  <line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round" />
                </svg>
              )}
              {iconType === 'clock' && (
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {iconType === 'percentage' && (
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
                  <line x1="19" y1="5" x2="5" y2="19" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="6.5" cy="6.5" r="2.5" />
                  <circle cx="17.5" cy="17.5" r="2.5" />
                </svg>
              )}
              {iconType === 'credit' && (
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="1" y1="10" x2="23" y2="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {iconType === 'heart' && (
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {!['document', 'clock', 'percentage', 'credit', 'heart'].includes(iconType) && (
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 11" />
                </svg>
              )}
            </div>
          );
        };

        return (
          <div className={`w-full h-full flex flex-col justify-between items-center relative z-10 select-none ${isSquare ? 'p-[4.5cqw]' : 'p-[6cqw]'}`}>
            {/* Background Elegant Foliage Overlays to enrich design */}
            <div className="absolute top-[3cqw] left-[3cqw] opacity-[0.35]">
              <Vectors.EucalyptusBranch colors={colors} scale={isSquare ? 0.35 : 0.45} />
            </div>
            <div className="absolute top-[3cqw] right-[3cqw] opacity-[0.35] text-right flex justify-end">
              <Vectors.ElegantRose colors={colors} scale={isSquare ? 0.35 : 0.45} />
            </div>
            <div className="absolute bottom-[8cqw] left-[3cqw] opacity-[0.35]">
              <Vectors.ElegantPeony colors={colors} scale={isSquare ? 0.3 : 0.4} />
            </div>
            <div className="absolute bottom-[8cqw] right-[3cqw] opacity-[0.35]">
              <Vectors.EucalyptusBranch colors={colors} scale={isSquare ? 0.3 : 0.4} style={{ transform: 'scaleX(-1)' }} />
            </div>

            {/* Headline */}
            <div className={`text-center ${isSquare ? 'mt-[1cqw]' : 'mt-[2cqw]'} relative`}>
              <h2
                className={`${scriptFont} leading-none tracking-wide`}
                style={{ color: colors.cocoa, fontSize: fsSectionHeader }}
                id="slide2-headline"
              >
                {s2.headline}
              </h2>
              {/* Elegant underscore floral ribbon */}
              <div className="h-[1px] w-[20cqw] mx-auto mt-[0.8cqw]" style={{ backgroundColor: `${colors.rose}60` }} />
            </div>

            {/* Stack of Cards - Spacious and perfectly readable */}
            <div className={`w-full max-w-[90%] flex flex-col ${isSquare ? 'gap-[1.2cqw]' : 'gap-[2cqw]'} my-auto z-10 px-[1cqw]`}>
              {s2.steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`flex items-center ${isSquare ? 'p-[1.8cqw] rounded-[1.8cqw]' : 'p-[2.5cqw] rounded-[2.5cqw]'} border transition-all duration-300 hover:translate-x-[0.5cqw]`}
                  style={{
                    backgroundColor: colors.cream,
                    borderColor: colors.blush,
                    borderWidth: '1.5px',
                    boxShadow: `0 4px 10px rgba(139, 94, 87, ${preferences.shadowOpacity / 1200})`,
                  }}
                  id={`slide2-step-${index}`}
                >
                  {/* Custom Elegant Number Indicator */}
                  <span 
                    className={`${serifFont} font-bold italic ${isSquare ? 'mr-[1.8cqw]' : 'mr-[2.5cqw]'} select-none text-brand-rose opacity-60`}
                    style={{ fontSize: isSquare ? 'calc(0.6rem + 0.8cqw)' : 'calc(0.7rem + 1cqw)' }}
                  >
                    0{index + 1}
                  </span>

                  {/* Step Icon Wrapper */}
                  <div 
                    className={`flex-shrink-0 ${isSquare ? 'p-[1cqw] rounded-[1.2cqw] mr-[2cqw]' : 'p-[1.5cqw] rounded-[1.8cqw] mr-[3cqw]'} bg-white border shadow-xs flex items-center justify-center`}
                    style={{ borderColor: `${colors.blush}50` }}
                  >
                    {renderStepIcon(step.icon)}
                  </div>

                  {/* Step Text - Highly legible cormorant/playfair display typography */}
                  <p
                    className={`${serifFont} leading-snug font-semibold`}
                    style={{ color: colors.softblack, fontSize: fsBodyText }}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className={`text-center ${isSquare ? 'mb-[1cqw]' : 'mb-[2cqw]'}`}>
              <p
                className={`${scriptFont}`}
                style={{ color: colors.cocoa, fontSize: fsFooterText }}
                id="slide2-footer"
              >
                {s2.footer}
              </p>
            </div>
          </div>
        );
      }

      case 3: {
        const s3 = data.slide3;
        return (
          <div className={`w-full h-full flex flex-col justify-between items-center relative z-10 select-none ${isSquare ? 'p-[4.5cqw]' : 'p-[6cqw]'}`}>
            {/* Headline */}
            <div className={`text-center ${isSquare ? 'mt-[1cqw]' : 'mt-[2cqw]'} flex flex-col items-center`}>
              <h2
                className={`${scriptFont} leading-none`}
                style={{ color: colors.cocoa, fontSize: fsSectionHeader }}
                id="slide3-headline"
              >
                {s3.headline}
              </h2>

              {/* Gold foil dividers with elegant botanical center */}
              <div className="flex items-center gap-[3cqw] mt-[0.8cqw] w-full max-w-[280px]">
                <div className="h-[1.5px] flex-grow" style={{ backgroundColor: colors.butter, opacity: 0.65 }} />
                <div className="flex-shrink-0">
                  <Vectors.PressedDaisy colors={colors} scale={isSquare ? 0.28 : 0.35} />
                </div>
                <div className="h-[1.5px] flex-grow" style={{ backgroundColor: colors.butter, opacity: 0.65 }} />
              </div>
            </div>

            {/* Column Layout Cards - Perfectly sized columns to fit fully within square boundaries */}
            <div className={`w-full grid grid-cols-2 ${isSquare ? 'gap-[2.5cqw] py-[1cqw]' : 'gap-[4cqw] py-[2cqw]'} my-auto max-w-[94%] px-[1cqw] z-10`}>
              
              {/* Left Card: Rose Bouquets - Staggered upwards with soft blush watercolor overlay */}
              <div
                className={`${isSquare ? 'p-[3.5cqw] rounded-[2cqw]' : 'p-[5cqw] rounded-[3cqw]'} border flex flex-col items-center text-center transition-all duration-300 relative overflow-hidden hover:scale-[1.02]`}
                style={{
                  backgroundColor: `${colors.watercolor}28`,
                  borderColor: colors.blush,
                  borderWidth: '2px',
                  boxShadow: `0 8px 24px rgba(139, 94, 87, ${preferences.shadowOpacity / 1200})`,
                  transform: isSquare ? 'none' : 'translateY(-1.5cqw)',
                }}
                id="slide3-left-card"
              >
                {/* Background decorative flower wash in card */}
                <div className="absolute right-[-4cqw] top-[-4cqw] opacity-10">
                  <Vectors.ElegantRose colors={colors} scale={0.8} />
                </div>

                <h3
                  className={`${serifFont} font-bold uppercase tracking-widest ${isSquare ? 'mb-[2cqw]' : 'mb-[3cqw]'} border-b pb-[1cqw] w-full`}
                  style={{ color: colors.cocoa, borderColor: `${colors.rose}40`, fontSize: fsCardTitle }}
                >
                  {s3.leftTitle}
                </h3>
                
                <div className={`flex flex-col ${isSquare ? 'gap-[1.2cqw]' : 'gap-[2.2cqw]'} justify-center flex-grow w-full`}>
                  {s3.leftItems.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-[0.3cqw]">
                      <p
                        className={`${serifFont} font-bold leading-normal text-brand-softblack`}
                        style={{ fontSize: fsBodyText }}
                      >
                        {item}
                      </p>
                      {i < s3.leftItems.length - 1 && (
                        <span className="w-1.5 h-1.5 rounded-full opacity-35" style={{ backgroundColor: colors.rose }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Card: Mixed Blooms - Staggered downwards with soft sage/botanical overlay */}
              <div
                className={`${isSquare ? 'p-[3.5cqw] rounded-[2cqw]' : 'p-[5cqw] rounded-[3cqw]'} border flex flex-col items-center text-center transition-all duration-300 relative overflow-hidden hover:scale-[1.02]`}
                style={{
                  backgroundColor: `${colors.seafoam}28`,
                  borderColor: `${colors.sage}80`,
                  borderWidth: '2px',
                  boxShadow: `0 8px 24px rgba(139, 94, 87, ${preferences.shadowOpacity / 1200})`,
                  transform: isSquare ? 'none' : 'translateY(1.5cqw)',
                }}
                id="slide3-right-card"
              >
                {/* Background decorative flower wash in card */}
                <div className="absolute left-[-4cqw] top-[-4cqw] opacity-10">
                  <Vectors.ElegantPeony colors={colors} scale={0.8} />
                </div>

                <h3
                  className={`${serifFont} font-bold uppercase tracking-widest ${isSquare ? 'mb-[2cqw]' : 'mb-[3cqw]'} border-b pb-[1cqw] w-full`}
                  style={{ color: colors.cocoa, borderColor: `${colors.rose}40`, fontSize: fsCardTitle }}
                >
                  {s3.rightTitle}
                </h3>

                <div className={`flex flex-col ${isSquare ? 'gap-[1.2cqw]' : 'gap-[2.2cqw]'} justify-center flex-grow w-full`}>
                  {s3.rightItems.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-[0.3cqw]">
                      <p
                        className={`${serifFont} font-bold leading-normal text-brand-softblack`}
                        style={{ fontSize: fsBodyText }}
                      >
                        {item}
                      </p>
                      {i < s3.rightItems.length - 1 && (
                        <span className="w-1.5 h-1.5 rounded-full opacity-35" style={{ backgroundColor: colors.sage }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Corner Decor Florals (overlapping border gracefully) */}
            <div className="absolute top-[3cqw] left-[3cqw] opacity-50">
              <Vectors.ElegantRose colors={colors} scale={0.4} />
            </div>
            <div className="absolute top-[3cqw] right-[3cqw] opacity-50">
              <Vectors.EucalyptusBranch colors={colors} scale={0.4} />
            </div>
            <div className="absolute bottom-[8cqw] left-[3cqw] opacity-50">
              <Vectors.ElegantPeony colors={colors} scale={0.4} />
            </div>
            <div className="absolute bottom-[8cqw] right-[3cqw] opacity-50">
              <Vectors.PressedDaisy colors={colors} scale={0.45} />
            </div>

            {/* Footer */}
            <div className="text-center mb-[2cqw]">
              <p
                className={`${scriptFont}`}
                style={{ color: colors.cocoa, fontSize: fsFooterText }}
                id="slide3-footer"
              >
                {s3.footer}
              </p>
            </div>
          </div>
        );
      }

      case 4: {
        const s4 = data.slide4;
        return (
          <div
            className={`w-full h-full flex flex-col justify-between items-center relative ${isSquare ? 'p-[4.5cqw]' : 'p-[6cqw]'} z-10 select-none ${
              preferences.showDeckledEdge ? 'deckled-left' : ''
            }`}
          >
            {/* Left page-lift shadow overlay to emphasize deckled luxury atelier paper feel */}
            {preferences.showDeckledEdge && (
              <div
                className="absolute top-0 bottom-0 left-0 w-[2cqw] pointer-events-none"
                style={{
                  boxShadow: 'inset 10px 0 12px -5px rgba(139, 94, 87, 0.08)',
                }}
              />
            )}

            {/* Rich Botanical Illustrations Scattered Artistically for Luxury feel */}
            <div className="absolute top-[2.5cqw] left-[5cqw] opacity-60 flex gap-[1.5cqw] items-center">
              <Vectors.GinkgoLeaf colors={colors} scale={isSquare ? 0.35 : 0.45} />
              <Vectors.PressedDaisy colors={colors} scale={isSquare ? 0.28 : 0.35} />
            </div>
            <div className="absolute top-[2.5cqw] right-[5cqw] opacity-60">
              <Vectors.GinkgoLeaf colors={colors} scale={isSquare ? 0.35 : 0.45} style={{ transform: 'scaleX(-1)' }} />
            </div>

            {/* Headline */}
            <div className={`text-center ${isSquare ? 'mt-[1cqw]' : 'mt-[1.5cqw]'}`}>
              <h2
                className={`${scriptFont} leading-none`}
                style={{ color: colors.cocoa, fontSize: fsSectionHeader }}
                id="slide4-headline"
              >
                {s4.headline}
              </h2>
              {/* Elegant dual line separator */}
              <div className="flex items-center gap-[1.5cqw] justify-center mt-[0.8cqw]">
                <div className="h-[1px] w-[6cqw]" style={{ backgroundColor: colors.rose }} />
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.butter }} />
                <div className="h-[1px] w-[6cqw]" style={{ backgroundColor: colors.rose }} />
              </div>
            </div>

            {/* 10 rounded label pills */}
            <div className={`w-full max-w-[92%] grid grid-cols-2 ${isSquare ? 'gap-x-[2.5cqw] gap-y-[1.2cqw]' : 'gap-x-[3.5cqw] gap-y-[2cqw]'} my-auto px-[1cqw] z-10`}>
              {s4.items.map((item, index) => {
                const isOdd = index % 2 === 0;
                // Seed a gentle rotation for handcrafted illustration style
                const rot = index % 3 === 0 ? 'rotate-[-0.8deg]' : index % 3 === 1 ? 'rotate-[1deg]' : 'rotate-[-0.4deg]';
                
                return (
                  <div
                    key={index}
                    className={`flex items-center justify-center ${isSquare ? 'py-[1.2cqw] px-[2cqw]' : 'py-[2cqw] px-[3cqw]'} rounded-full border text-center transition-all duration-300 hover:scale-[1.04] hover:shadow-md ${rot}`}
                    style={{
                      backgroundColor: isOdd ? `${colors.blush}35` : `${colors.cream}ee`,
                      borderColor: colors.rose,
                      borderWidth: '1.5px',
                      boxShadow: `0 3px 8px rgba(139, 94, 87, ${(preferences.shadowOpacity * 0.8) / 1000})`,
                    }}
                    id={`slide4-item-${index}`}
                  >
                    <span
                      className={`${serifFont} font-bold tracking-wide`}
                      style={{ color: colors.softblack, fontSize: fsLabelText }}
                    >
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className={`text-center ${isSquare ? 'mb-[1cqw]' : 'mb-[2cqw]'}`}>
              <p
                className={`${scriptFont}`}
                style={{ color: colors.cocoa, fontSize: fsFooterText }}
                id="slide4-footer"
              >
                {s4.footer}
              </p>
            </div>
          </div>
        );
      }
      case 5: {
        const s5 = data.slide5;
        const themeCard = getThemeCardStyles();

        const cardList = s5.cards && s5.cards.length >= 4 
          ? s5.cards.slice(0, 4) 
          : (s5.items || []).slice(0, 4).map((item, idx) => {
              const parts = item.split(':');
              return {
                icon: idx === 0 ? '✂️' : idx === 1 ? '💧' : idx === 2 ? '☀️' : '🌸',
                title: parts[0]?.trim() || `Step ${idx + 1}`,
                desc: parts[1]?.trim() || item,
              };
            });

        return (
          <div className={`w-full h-full flex flex-col justify-between items-center relative ${isSquare ? 'p-[4.5cqw]' : 'p-[6cqw]'} z-10 select-none`}>
            {/* Corner Decor Florals */}
            <div className="absolute top-[3cqw] left-[3cqw] opacity-50">
              <Vectors.EucalyptusBranch colors={colors} scale={isSquare ? 0.3 : 0.4} />
            </div>
            <div className="absolute top-[3cqw] right-[3cqw] opacity-50">
              <Vectors.ElegantRose colors={colors} scale={isSquare ? 0.3 : 0.4} />
            </div>
            <div className="absolute bottom-[8cqw] left-[3cqw] opacity-50">
              <Vectors.ElegantPeony colors={colors} scale={isSquare ? 0.3 : 0.4} />
            </div>
            <div className="absolute bottom-[8cqw] right-[3cqw] opacity-50">
              <Vectors.LavenderSprig colors={colors} scale={isSquare ? 0.3 : 0.4} style={{ transform: 'scaleX(-1)' }} />
            </div>

            {/* Headline */}
            <div className={`text-center ${isSquare ? 'mt-[1cqw]' : 'mt-[1.5cqw]'} relative flex flex-col items-center`}>
              {renderThemeHeaderEmblem()}
              <h2
                className={`${scriptFont} leading-none tracking-wide`}
                style={{ ...scriptStyle, color: colors.cocoa, fontSize: fsSectionHeader }}
                id="slide5-headline"
              >
                {s5.headline}
              </h2>
              {/* Elegant underscore floral ribbon */}
              <div className="h-[1px] w-[20cqw] mx-auto mt-[0.8cqw]" style={{ backgroundColor: `${colors.rose}60` }} />
            </div>

            {/* 4 Cards Grid - Luxurious 2x2 Grid */}
            <div className={`w-full max-w-[94%] grid grid-cols-2 ${isSquare ? 'gap-[1.8cqw]' : 'gap-[3cqw]'} my-auto z-10 px-[1cqw]`}>
              {cardList.map((card, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-start justify-between ${isSquare ? 'p-[2.2cqw]' : 'p-[3.2cqw]'} transition-all duration-300 hover:scale-[1.03]`}
                  style={{
                    backgroundColor: themeCard.bg,
                    borderColor: themeCard.borderColor,
                    borderWidth: themeCard.borderWidth,
                    borderRadius: themeCard.borderRadius,
                    boxShadow: themeCard.boxShadow,
                  }}
                  id={`slide5-item-${index}`}
                >
                  <div className="flex items-center justify-between w-full mb-[0.8cqw]">
                    <div
                      className={`${isSquare ? 'w-[4.8cqw] h-[4.8cqw]' : 'w-[5.5cqw] h-[5.5cqw]'} rounded-full border flex items-center justify-center font-bold`}
                      style={{
                        backgroundColor: colors.offwhite,
                        borderColor: themeCard.borderColor,
                        borderWidth: '1.5px',
                        color: colors.cocoa,
                        fontSize: isSquare ? '2.4cqw' : '2.8cqw',
                      }}
                    >
                      {card.icon || index + 1}
                    </div>
                    <span
                      className={`${serifFont} font-bold text-xs uppercase tracking-widest opacity-60`}
                      style={{ ...serifStyle, color: colors.cocoa, fontSize: fsPreorderTitle }}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3
                    className={`${serifFont} font-bold mb-[0.5cqw] text-left leading-snug`}
                    style={{ ...serifStyle, color: colors.cocoa, fontSize: fsCardTitle }}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`${sansFont} leading-snug text-left opacity-90`}
                    style={{ ...sansStyle, color: colors.softblack, fontSize: fsBodyText }}
                  >
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className={`text-center ${isSquare ? 'mb-[1cqw]' : 'mb-[2cqw]'}`}>
              <p
                className={`${scriptFont}`}
                style={{ ...scriptStyle, color: colors.cocoa, fontSize: fsFooterText }}
                id="slide5-footer"
              >
                {s5.footer}
              </p>
            </div>
          </div>
        );
      }
      case 6: {
        const s6 = data.slide6;
        return (
          <div className={`w-full h-full flex flex-col justify-between items-center relative ${isSquare ? 'p-[4.5cqw]' : 'p-[6cqw]'} z-10 select-none`}>
            {/* Corner Decor Florals */}
            <div className="absolute top-[3cqw] left-[3cqw] opacity-50">
              <Vectors.ElegantRose colors={colors} scale={isSquare ? 0.3 : 0.4} />
            </div>
            <div className="absolute top-[3cqw] right-[3cqw] opacity-50">
              <Vectors.EucalyptusBranch colors={colors} scale={isSquare ? 0.3 : 0.4} />
            </div>
            <div className="absolute bottom-[8cqw] left-[3cqw] opacity-50">
              <Vectors.ElegantPeony colors={colors} scale={isSquare ? 0.3 : 0.4} />
            </div>
            <div className="absolute bottom-[8cqw] right-[3cqw] opacity-50">
              <Vectors.PressedDaisy colors={colors} scale={isSquare ? 0.32 : 0.45} />
            </div>

            {/* Headline */}
            <div className={`text-center ${isSquare ? 'mt-[1cqw]' : 'mt-[2cqw]'} flex flex-col items-center`}>
              <h2
                className={`${scriptFont} leading-none`}
                style={{ color: colors.cocoa, fontSize: fsSectionHeader }}
                id="slide6-headline"
              >
                {s6.headline}
              </h2>

              {/* Gold foil dividers with elegant botanical center */}
              <div className="flex items-center gap-[3cqw] mt-[0.8cqw] w-full max-w-[280px]">
                <div className="h-[1.5px] flex-grow" style={{ backgroundColor: colors.butter, opacity: 0.65 }} />
                <div className="flex-shrink-0">
                  <Vectors.PressedDaisy colors={colors} scale={isSquare ? 0.28 : 0.35} />
                </div>
                <div className="h-[1.5px] flex-grow" style={{ backgroundColor: colors.butter, opacity: 0.65 }} />
              </div>
            </div>

            {/* Double column booking details cards - Premium Staggered, Color Blocked Layout */}
            <div className={`w-full grid grid-cols-2 ${isSquare ? 'gap-[2.5cqw] py-[1cqw]' : 'gap-[4cqw] py-[2cqw]'} my-auto max-w-[94%] px-[1cqw] z-10`}>
              {/* Left card - Pale Blush Rose background */}
              <div
                className={`${isSquare ? 'p-[3.5cqw] rounded-[2cqw]' : 'p-[5cqw] rounded-[3cqw]'} border flex flex-col items-center text-center transition-all duration-300 relative overflow-hidden hover:scale-[1.02]`}
                style={{
                  backgroundColor: `${colors.watercolor}28`,
                  borderColor: colors.blush,
                  borderWidth: '2px',
                  boxShadow: `0 8px 24px rgba(139, 94, 87, ${preferences.shadowOpacity / 1200})`,
                  transform: isSquare ? 'none' : 'translateY(-1.5cqw)',
                }}
                id="slide6-left-card"
              >
                <div className="absolute right-[-4cqw] top-[-4cqw] opacity-10">
                  <Vectors.ElegantRose colors={colors} scale={0.8} />
                </div>

                <h3
                  className={`${serifFont} font-bold uppercase tracking-widest ${isSquare ? 'mb-[2cqw]' : 'mb-[3cqw]'} border-b pb-[1cqw] w-full`}
                  style={{ color: colors.cocoa, borderColor: `${colors.rose}40`, fontSize: fsCardTitle }}
                >
                  {s6.leftTitle}
                </h3>
                
                <div className={`flex flex-col ${isSquare ? 'gap-[1.2cqw]' : 'gap-[2.2cqw]'} justify-center flex-grow w-full`}>
                  {s6.leftItems.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-[0.3cqw]">
                      <p
                        className={`${serifFont} font-bold leading-normal text-brand-softblack`}
                        style={{ fontSize: fsBodyText }}
                      >
                        {item}
                      </p>
                      {i < s6.leftItems.length - 1 && (
                        <span className="w-1.5 h-1.5 rounded-full opacity-35" style={{ backgroundColor: colors.rose }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right card - Pale Sage Green background */}
              <div
                className={`${isSquare ? 'p-[3.5cqw] rounded-[2cqw]' : 'p-[5cqw] rounded-[3cqw]'} border flex flex-col items-center text-center transition-all duration-300 relative overflow-hidden hover:scale-[1.02]`}
                style={{
                  backgroundColor: `${colors.seafoam}28`,
                  borderColor: `${colors.sage}80`,
                  borderWidth: '2px',
                  boxShadow: `0 8px 24px rgba(139, 94, 87, ${preferences.shadowOpacity / 1200})`,
                  transform: isSquare ? 'none' : 'translateY(1.5cqw)',
                }}
                id="slide6-right-card"
              >
                <div className="absolute left-[-4cqw] top-[-4cqw] opacity-10">
                  <Vectors.ElegantPeony colors={colors} scale={0.8} />
                </div>

                <h3
                  className={`${serifFont} font-bold uppercase tracking-widest ${isSquare ? 'mb-[2cqw]' : 'mb-[3cqw]'} border-b pb-[1cqw] w-full`}
                  style={{ color: colors.cocoa, borderColor: `${colors.rose}40`, fontSize: fsCardTitle }}
                >
                  {s6.rightTitle}
                </h3>

                <div className={`flex flex-col ${isSquare ? 'gap-[1.2cqw]' : 'gap-[2.2cqw]'} justify-center flex-grow w-full`}>
                  {s6.rightItems.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-[0.3cqw]">
                      <p
                        className={`${serifFont} font-bold leading-normal text-brand-softblack`}
                        style={{ fontSize: fsBodyText }}
                      >
                        {item}
                      </p>
                      {i < s6.rightItems.length - 1 && (
                        <span className="w-1.5 h-1.5 rounded-full opacity-35" style={{ backgroundColor: colors.sage }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className={`text-center ${isSquare ? 'mb-[1cqw]' : 'mb-[2cqw]'}`}>
              <p
                className={`${scriptFont}`}
                style={{ color: colors.cocoa, fontSize: fsFooterText }}
                id="slide6-footer"
              >
                {s6.footer}
              </p>
            </div>
          </div>
        );
      }
      default:
        return null;
    }
  };

  // Select aspect ratio class
  const aspectClass = aspectRatio === '4:5' ? 'aspect-[4/5]' : 'aspect-square';

  return (
    <div
      className={`cotton-paper w-full overflow-hidden flex items-center justify-center relative ${
        isHighRes ? '' : 'shadow-lg rounded-2xl'
      } ${isHighRes ? '' : aspectClass} ${className}`}
      style={{
        width: isHighRes ? (aspectRatio === '1:1' ? '3000px' : '2400px') : undefined,
        height: isHighRes ? '3000px' : undefined,
        boxShadow: isHighRes 
          ? 'none' 
          : `0 16px 40px rgba(139, 94, 87, ${preferences.shadowOpacity / 350})`,
        borderRadius: isHighRes ? '0px' : undefined,
        containerType: 'inline-size',
      }}
      id={`slide-canvas-container-${slideId}`}
    >
      {/* 1. Base watercolor washes */}
      {renderWatercolorWashes(slideId)}

      {/* 2. Delicate gold foil flecks */}
      {renderGoldFlecks(slideId)}

      {/* 3. Outer border frame */}
      <div
        className={`absolute inset-[3.2cqw] pointer-events-none z-25 ${isHighRes ? 'rounded-none' : 'rounded-xl'}`}
        style={borderStyle}
      />

      {/* 4. Fine dotted sub-frame overlay for premium stationery feel */}
      <div
        className={`absolute inset-[3.8cqw] pointer-events-none z-24 ${isHighRes ? 'rounded-none' : 'rounded-lg'}`}
        style={innerDottedStyle}
      />

      {/* 4b. Double Gold Inset Foil line if requested */}
      {preferences.frameStyle === 'double_gold_inset' && (
        <div
          className="absolute inset-[4.4cqw] pointer-events-none z-24 border border-amber-400/80 rounded-md"
        />
      )}

      {/* 5. Theme & Atelier Corner Accents */}
      {renderAtelierCornerMotifs()}

      {/* 5b. Atelier Wax Seal */}
      {renderAtelierWaxSeal()}

      {/* 5c. Atelier Ribbon Tie */}
      {renderAtelierRibbonTie()}

      {/* 6. Actual layout content */}
      {renderSlideContent()}
    </div>
  );
};
