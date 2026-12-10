import React, { useRef, useState } from 'react';
import {
  Check,
  Palette,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Type,
  Upload,
} from 'lucide-react';
import {
  BrandAssetsState,
  BrandColors,
  BrandLogoId,
  StylePreferences,
  TemplateThemeId,
  TypographyPresetId,
} from '../types';
import {
  BRAND_LOGO_OPTIONS,
  BRAND_THEMES,
  MAIN_GRACE_BOUQUET_LOGO_PATH,
  TYPOGRAPHY_PRESETS,
  resolveActiveLogoId,
  resolveLogoOptionUrl,
} from '../brand/brandSystem';
import { LogoPaletteStudio } from './LogoPaletteStudio';
import { LogoMockupStudio } from './LogoMockupStudio';
import { processTransparentLogo } from '../utils/logoProcessor';

interface BrandStudioWorkspaceProps {
  brandAssets: BrandAssetsState;
  setBrandAssets: React.Dispatch<React.SetStateAction<BrandAssetsState>>;
  preferences: StylePreferences;
  brandColors: BrandColors;
  activeSlide: number;
  onSelectTheme: (themeId: TemplateThemeId) => void;
  onApplyTypographyPreset: (presetId: TypographyPresetId) => void;
  onUpdatePreferences: (patch: Partial<StylePreferences>) => void;
  triggerNotification: (msg: string) => void;
}

export const BrandStudioWorkspace: React.FC<BrandStudioWorkspaceProps> = ({
  brandAssets,
  setBrandAssets,
  preferences,
  brandColors,
  activeSlide,
  onSelectTheme,
  onApplyTypographyPreset,
  onUpdatePreferences,
  triggerNotification,
}) => {
  const [brandTab, setBrandTab] = useState<'identity' | 'palette' | 'mockups'>('identity');
  const [showLogoBgClean, setShowLogoBgClean] = useState<boolean>(false);
  const logoUploadRef = useRef<HTMLInputElement>(null);

  const activeLogoId = resolveActiveLogoId(brandAssets);
  const activeLogoSrc =
    brandAssets.masterLogoUrl || MAIN_GRACE_BOUQUET_LOGO_PATH;

  const handleSelectLogoPreset = (logoId: BrandLogoId) => {
    const opt = BRAND_LOGO_OPTIONS.find((o) => o.id === logoId);
    const nextUrl =
      logoId === 'custom'
        ? brandAssets.customLogoUrl || MAIN_GRACE_BOUQUET_LOGO_PATH
        : opt?.url || MAIN_GRACE_BOUQUET_LOGO_PATH;
    setBrandAssets((prev) => ({
      ...prev,
      activeLogoId: logoId,
      masterLogoUrl: nextUrl,
      isDefaultLogo: logoId === 'grace_bouquet',
      logoFileName: opt?.name || prev.customLogoName || 'grace-and-vine-logo.png',
    }));
    triggerNotification(`Active brand logo set to ${opt?.name || 'Custom Logo'}`);
  };

  const handleUploadCustomLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const finalUrl = showLogoBgClean
          ? await processTransparentLogo(reader.result)
          : reader.result;
        setBrandAssets((prev) => ({
          ...prev,
          activeLogoId: 'custom',
          masterLogoUrl: finalUrl,
          customLogoUrl: finalUrl,
          customLogoName: file.name,
          logoFileName: file.name,
          isDefaultLogo: false,
        }));
        triggerNotification(`Uploaded custom logo "${file.name}"`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      <input
        ref={logoUploadRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="hidden"
        onChange={handleUploadCustomLogo}
      />

      {/* Brand Studio Top Bar */}
      <div className="bg-white border border-[#D9C2B6] rounded-md p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
            Grace &amp; Vine · Official Brand System
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#5D1F28] mt-0.5">
            Brand Studio
          </h1>
          <p className="text-xs text-[#6D4548] mt-1 max-w-2xl">
            Manage the preserved official Grace &amp; Vine master logo, switch cleanly between Theme A (Tuscan Terracotta) and Theme B (Tuscan Sunset), download 2K transparent logos, or render merch mockups.
          </p>
        </div>

        <div className="inline-flex rounded border border-[#D9C2B6] bg-[#FAF6F0] p-1 self-start">
          <button
            type="button"
            onClick={() => setBrandTab('identity')}
            className={`px-3.5 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              brandTab === 'identity'
                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                : 'text-[#6D4548] hover:text-[#5D1F28]'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            Themes &amp; Logo Rules
          </button>
          <button
            type="button"
            onClick={() => setBrandTab('palette')}
            className={`px-3.5 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              brandTab === 'palette'
                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                : 'text-[#6D4548] hover:text-[#5D1F28]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Personal Logo &amp; Palette Kit
          </button>
          <button
            type="button"
            onClick={() => setBrandTab('mockups')}
            className={`px-3.5 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              brandTab === 'mockups'
                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                : 'text-[#6D4548] hover:text-[#5D1F28]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Merch Mockups
          </button>
        </div>
      </div>

      {brandTab === 'identity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* STRICT TWO-THEME BRAND SYSTEM */}
          <section className="lg:col-span-6 bg-white border border-[#D9C2B6] rounded-md p-5 flex flex-col gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
                Two-Theme Atelier System
              </span>
              <h2 className="font-serif text-xl font-semibold text-[#5D1F28]">
                Official Brand Themes
              </h2>
              <p className="text-xs text-[#6D4548] mt-0.5">
                Every studio workspace control, preview canvas, and export harmonizes strictly under these two complementary palettes.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {BRAND_THEMES.map((theme) => {
                const isSelected = preferences.themeId === theme.id;
                const swatches = [
                  { label: 'Surface', hex: theme.colors.primarySurface },
                  { label: 'Terracotta / Peach', hex: theme.colors.terracotta },
                  { label: 'Burgundy', hex: theme.colors.deepAccent },
                  { label: 'Blush / Rose', hex: theme.colors.mutedAccent },
                  { label: 'Gold / Bronze', hex: theme.colors.metallicAccent },
                ];

                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onSelectTheme(theme.id)}
                    className={`text-left p-4 rounded-md border transition-all cursor-pointer flex flex-col gap-3 ${
                      isSelected
                        ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]/30'
                        : 'border-[#D9C2B6] bg-white hover:border-[#5D1F28]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C46D53]">
                          {theme.subtitle}
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-[#5D1F28]">
                          {theme.name}
                        </h3>
                      </div>
                      {isSelected && (
                        <span className="px-2 py-0.5 rounded-xs bg-[#5D1F28] text-[#FAF6F0] text-[10px] font-semibold flex items-center gap-1 shrink-0">
                          <Check className="w-3 h-3" />
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6D4548] leading-relaxed">{theme.description}</p>
                    <div className="grid grid-cols-5 gap-2">
                      {swatches.map((sw) => (
                        <div key={sw.label} className="flex flex-col gap-1">
                          <div
                            className="h-8 rounded-xs border border-[#D9C2B6]"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <span className="text-[10px] font-mono text-[#6D4548] truncate">
                            {sw.hex}
                          </span>
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Typography Pairings including Times New Roman */}
            <div className="pt-2 border-t border-[#EAE0D5] flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-[#C46D53]" />
                <h3 className="font-serif text-lg font-semibold text-[#5D1F28]">
                  Editorial Typography Pairing
                </h3>
              </div>
              <select
                value={preferences.typographyPresetId}
                onChange={(e) => onApplyTypographyPreset(e.target.value as TypographyPresetId)}
                className="w-full p-2.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-xs font-semibold text-[#5D1F28]"
              >
                {TYPOGRAPHY_PRESETS.map((tp) => (
                  <option key={tp.id} value={tp.id}>
                    {tp.name} — {tp.description}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* OFFICIAL LOGO MANAGER & GUIDELINES */}
          <section className="lg:col-span-6 bg-white border border-[#D9C2B6] rounded-md p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
                  Master Identity Mark
                </span>
                <h2 className="font-serif text-xl font-semibold text-[#5D1F28]">
                  Grace &amp; Vine Master Logo
                </h2>
                <p className="text-xs text-[#6D4548] mt-0.5">
                  Preserves original artwork proportions faithfully—never cropped or swapped for a generic monogram.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectLogoPreset('grace_bouquet')}
                className="px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[11px] font-semibold text-[#5D1F28] flex items-center gap-1 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Default
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BRAND_LOGO_OPTIONS.map((opt) => {
                const isActive = activeLogoId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectLogoPreset(opt.id)}
                    className={`p-3 rounded border text-left flex items-center gap-3 cursor-pointer transition-all ${
                      isActive
                        ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]/30'
                        : 'border-[#D9C2B6] bg-white hover:border-[#5D1F28]'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-xs border border-[#EAE0D5] bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src={opt.url}
                        alt={opt.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-[#5D1F28] block truncate">
                        {opt.name}
                      </span>
                      <span className="text-[10px] text-[#6D4548] line-clamp-2">
                        {opt.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}

              <div className="p-3 rounded border border-dashed border-[#B8965A] bg-[#FAF6F0] flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#5D1F28]">Upload Custom Logo</span>
                  <label className="text-[10px] text-[#6D4548] flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showLogoBgClean}
                      onChange={(e) => setShowLogoBgClean(e.target.checked)}
                      className="accent-[#5D1F28]"
                    />
                    Auto-Remove BG
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() => logoUploadRef.current?.click()}
                  className="w-full py-1.5 px-3 rounded bg-white border border-[#D9C2B6] hover:border-[#5D1F28] text-xs font-semibold text-[#5D1F28] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Select PNG / SVG
                </button>
              </div>
            </div>

            {/* Placement & Per-Slide Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EAE0D5]">
              <label className="flex flex-col gap-1 text-xs">
                <span className="font-semibold text-[#5D1F28]">Logo Placement Scope</span>
                <select
                  value={preferences.logoPlacement || 'cover_only'}
                  onChange={(e) =>
                    onUpdatePreferences({ logoPlacement: e.target.value as any })
                  }
                  className="p-2 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[#5D1F28]"
                >
                  <option value="cover_only">Slide 1 Cover Only (Recommended)</option>
                  <option value="cover_and_closing">Cover &amp; Closing Slide</option>
                  <option value="all_slides">All Carousel Slides</option>
                  <option value="none">Hide Corner Logo</option>
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs">
                <span className="font-semibold text-[#5D1F28]">
                  Logo Size ({preferences.logoHeightCqw.toFixed(1)}%)
                </span>
                <input
                  type="range"
                  min={2.5}
                  max={10}
                  step={0.5}
                  value={preferences.logoHeightCqw}
                  onChange={(e) =>
                    onUpdatePreferences({ logoHeightCqw: Number(e.target.value) })
                  }
                  className="accent-[#5D1F28] mt-2"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs">
                <span className="font-semibold text-[#5D1F28]">
                  Slide {activeSlide} Logo Override
                </span>
                <select
                  value={preferences.slideLogos?.[activeSlide] || ''}
                  onChange={(e) => {
                    const next = { ...(preferences.slideLogos || {}) };
                    if (e.target.value) next[activeSlide] = e.target.value;
                    else delete next[activeSlide];
                    onUpdatePreferences({ slideLogos: next });
                  }}
                  className="p-2 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[#5D1F28]"
                >
                  <option value="">Use Default Active Logo</option>
                  {BRAND_LOGO_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 text-xs text-[#5D1F28] pt-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.showGvMonogramWatermark}
                  onChange={(e) =>
                    onUpdatePreferences({ showGvMonogramWatermark: e.target.checked })
                  }
                  className="accent-[#5D1F28] w-4 h-4"
                />
                <span>Show GV footer monogram seal</span>
              </label>
            </div>
          </section>
        </div>
      )}

      {brandTab === 'palette' && (
        <div className="bg-white border border-[#D9C2B6] rounded-md p-4 sm:p-6">
          <LogoPaletteStudio
            logoSrc={resolveLogoOptionUrl(activeLogoId, brandAssets) || activeLogoSrc}
            logoName={brandAssets.logoFileName || 'grace-and-vine-official-logo.jpg'}
            brandColors={brandColors}
            triggerNotification={triggerNotification}
          />
        </div>
      )}

      {brandTab === 'mockups' && (
        <div className="bg-white border border-[#D9C2B6] rounded-md p-4 sm:p-6">
          <LogoMockupStudio
            brandAssets={brandAssets}
            brandColors={brandColors}
            triggerNotification={triggerNotification}
          />
        </div>
      )}
    </div>
  );
};
