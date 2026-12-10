import React from 'react';
import {
  FramedPhoto,
  PriceSlot,
  SwatchRow,
  ValentineSlideProps,
  getAddOns,
  getRoseColors,
  getTiers,
} from './shared';

/**
 * DESIGN 06 — THE SCULPTURAL FLORAL
 * Architectural arrangements as sculptural objects: raw travertine stone,
 * asymmetrical off-grid blocks, bold shadows & strong geometric tension.
 */
export function renderDesign06SculpturalFloral(props: ValentineSlideProps): React.ReactNode {
  const {
    slideId,
    data,
    colors,
    headingFont,
    bodyFont,
    headingStyle,
    contentScale,
    placement,
    secondaryPlacement,
  } = props;
  const s = contentScale;
  const tiers = getTiers(data);
  const roseColors = getRoseColors(data);
  const addOns = getAddOns(data);

  switch (slideId) {
    case 1:
      return (
        <div className="flex-1 w-full relative overflow-hidden p-[4.5cqw] flex flex-col justify-between" style={{ backgroundColor: '#EAE1D5' }}>
          <div className="absolute right-0 top-[6cqw] bottom-[6cqw] w-[62%] overflow-hidden shadow-2xl">
            <FramedPhoto placement={placement} fallbackPhotoId="sculptural_burgundy_vase" colors={colors} />
          </div>

          <div className="relative z-10 w-[56%] p-[2.6cqw]" style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}>
            <span className="block uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.22em', color: '#F1C3AF' }}>
              {data.slide1.eyebrow}
            </span>
            <h1 className="mt-[0.8cqw]" style={{ ...headingStyle, fontSize: `${6.8 * s}cqw`, lineHeight: 0.94, color: '#FAF6F0' }}>
              {data.slide1.headline}
            </h1>
          </div>

          <div className="relative z-10 w-[58%] p-[2.8cqw] border shadow-xl" style={{ backgroundColor: '#FAF6F0', borderColor: colors.deepAccent }}>
            <span className="block uppercase font-bold" style={{ fontFamily: headingFont, fontSize: `${2.8 * s}cqw`, color: colors.terracotta }}>
              {data.slide1.subHeadline}
            </span>
            <p className="mt-[0.6cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
              {data.slide1.subheading}
            </p>
            <div className="mt-[1.4cqw] pt-[1cqw] border-t flex items-center justify-between" style={{ borderColor: colors.borderHairline }}>
              <span className="font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.deepAccent }}>
                {data.slide1.preOrderStart}
              </span>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: colors.terracotta }}>
                {data.slide1.ctaText} →
              </span>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full grid grid-cols-12 overflow-hidden" style={{ backgroundColor: '#F3ECE2' }}>
          <div className="col-span-7 p-[3.8cqw] flex flex-col justify-between">
            <div>
              <div className="w-[8cqw] h-[0.45cqw] mb-[1cqw]" style={{ backgroundColor: colors.terracotta }} />
              <h2 style={{ ...headingStyle, fontSize: `${4.6 * s}cqw`, color: colors.deepAccent }}>
                {data.slide2.headline}
              </h2>
              <p className="mt-[0.4cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, color: colors.inkMuted }}>
                {data.slide2.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-[1.2cqw] my-[1cqw]">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="p-[1.5cqw] border-l-2"
                  style={{ backgroundColor: '#FAF6F0', borderColor: colors.deepAccent }}
                >
                  <div className="flex items-baseline justify-between gap-[0.8cqw]">
                    <span className="tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${2.7 * s}cqw`, color: colors.deepAccent }}>
                      {tier.stemCount}
                    </span>
                    <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.4 * s} />
                  </div>
                  <span className="block mt-[0.35cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, color: colors.inkMuted }}>
                    {tier.colorRule}
                  </span>
                </div>
              ))}
            </div>

            <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor={colors.deepAccent} borderColor={colors.borderHairline} scale={s * 0.88} compact />
          </div>

          <div className="col-span-5 h-full p-[2.6cqw] flex flex-col justify-end relative" style={{ backgroundColor: colors.deepAccent }}>
            <div className="w-full h-[78%] overflow-hidden shadow-xl">
              <FramedPhoto placement={placement} fallbackPhotoId="couture_crimson_stone" colors={colors} />
            </div>
            <span className="mt-[1.4cqw] uppercase tracking-[0.2em] text-[#F1C3AF]" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw` }}>
              25–200 STEMS · 6 SHADES
            </span>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] relative overflow-hidden" style={{ backgroundColor: '#FAF6F0' }}>
          <div className="flex items-start justify-between gap-[2cqw]">
            <div>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', color: colors.terracotta }}>
                ARCHITECTURAL DETAIL
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.9 * s}cqw`, color: colors.deepAccent, marginTop: '0.4cqw' }}>
                {data.slide3.headline}
              </h2>
            </div>
            <div className="w-[34cqw] h-[28cqw] overflow-hidden shadow-lg shrink-0">
              <FramedPhoto placement={placement} fallbackPhotoId="still_life_glass_ribbon" colors={colors} />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-[2.2cqw] mt-[1.5cqw]">
            {addOns.map((addon, idx) => (
              <div
                key={addon.id}
                className="col-span-6 p-[2.4cqw] flex flex-col justify-between gap-[1cqw]"
                style={{
                  backgroundColor: idx === 0 ? colors.deepAccent : '#F1E6D9',
                  color: idx === 0 ? '#FAF6F0' : colors.deepAccent,
                }}
              >
                <span className="tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${3.5 * s}cqw`, color: idx === 0 ? '#F1C3AF' : colors.terracotta }}>
                  {addon.price}
                </span>
                <div>
                  <h3 style={{ fontFamily: headingFont, fontSize: `${2.75 * s}cqw`, fontWeight: 700, lineHeight: 1.15 }}>
                    {addon.name}
                  </h3>
                  {addon.detail && (
                    <p className="mt-[0.5cqw] opacity-85" style={{ fontFamily: bodyFont, fontSize: `${1.78 * s}cqw`, lineHeight: 1.38 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {data.slide3.specialNote && (
            <div className="p-[2cqw] border-l-4" style={{ borderColor: colors.terracotta, backgroundColor: '#F3ECE2' }}>
              <p style={{ fontFamily: headingFont, fontSize: `${2.35 * s}cqw`, fontWeight: 700, color: colors.deepAccent }}>
                {data.slide3.specialNote}
              </p>
            </div>
          )}
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full grid grid-cols-12 overflow-hidden" style={{ backgroundColor: '#FAF6F0' }}>
          <div className="col-span-4 h-full overflow-hidden relative">
            <FramedPhoto placement={placement} fallbackPhotoId="macro_rosebud_awakening" colors={colors} />
          </div>
          <div className="col-span-8 p-[4.2cqw] flex flex-col justify-between">
            <div className="border-b-2 pb-[1.3cqw]" style={{ borderColor: colors.deepAccent }}>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.2em', color: colors.terracotta }}>
                {data.slide4.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent }}>
                {data.slide4.headline}
              </h2>
            </div>

            <div className="flex-1 flex flex-col justify-evenly py-[1cqw]">
              {data.slide4.items.map((item, idx) => (
                <div key={idx} className="flex items-baseline gap-[1.8cqw] py-[1cqw] border-b" style={{ borderColor: colors.borderHairline }}>
                  <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.85 * s}cqw`, color: colors.terracotta }}>
                    0{idx + 1}
                  </span>
                  <p style={{ fontFamily: bodyFont, fontSize: `${2.12 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden" style={{ backgroundColor: '#EAE1D5' }}>
          <div className="flex items-end justify-between">
            <div>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', color: colors.terracotta }}>
                ORDER SEQUENCE
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: colors.deepAccent }}>
                {data.slide5.headline}
              </h2>
            </div>
            <div className="w-[15cqw] h-[15cqw] overflow-hidden shadow-md shrink-0">
              <FramedPhoto placement={placement} fallbackPhotoId="roses_blue_white" colors={colors} />
            </div>
          </div>

          <div className="flex flex-col gap-[1.5cqw] my-[1.2cqw]">
            {data.slide5.items.map((step, idx) => (
              <div
                key={idx}
                className="p-[2cqw] flex items-center gap-[2cqw] shadow-sm"
                style={{
                  backgroundColor: '#FAF6F0',
                  marginLeft: idx === 1 ? '4cqw' : idx === 2 ? '8cqw' : '0cqw',
                }}
              >
                <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${3.3 * s}cqw`, color: colors.deepAccent }}>
                  0{idx + 1}
                </span>
                <p style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="p-[2cqw] flex items-center justify-between gap-[2cqw]" style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}>
            <div>
              <span className="block uppercase text-[#F1C3AF] font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.16em' }}>
                {data.slide5.orderFormLabel || 'Order Form Link'}
              </span>
              <span className="block mt-[0.3cqw]" style={{ fontFamily: headingFont, fontSize: `${2.05 * s}cqw` }}>
                {data.orderFormUrl || 'Submit via link in bio · 24h invoice'}
              </span>
            </div>
            <span className="font-bold shrink-0" style={{ fontFamily: bodyFont, fontSize: `${1.7 * s}cqw`, color: '#F1C3AF' }}>
              {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
            </span>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.5cqw] overflow-hidden" style={{ backgroundColor: '#1E080D', color: '#FAF6F0' }}>
          <div className="w-full h-[46cqw] overflow-hidden relative shadow-2xl">
            <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="red_obsession_roses" colors={colors} />
          </div>
          <div className="flex flex-col gap-[1.3cqw] pt-[1.5cqw]">
            <span className="uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.24em', color: '#F1C3AF', fontWeight: 700 }}>
              {data.slide6.preorderDates}
            </span>
            <h2 style={{ ...headingStyle, fontSize: `${5.6 * s}cqw`, lineHeight: 0.96, color: '#FAF6F0' }}>
              {data.slide6.headline}
            </h2>
            <div className="flex items-center justify-between border-t pt-[1.2cqw]" style={{ borderColor: 'rgba(241,195,175,0.35)' }}>
              <span style={{ fontFamily: bodyFont, fontSize: `${2.0 * s}cqw`, color: 'rgba(250,246,240,0.88)' }}>
                {data.slide6.subheading}
              </span>
              <span className="shrink-0 font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.7 * s}cqw`, color: '#F1C3AF' }}>
                {data.slide6.rightItems[0]}
              </span>
            </div>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden" style={{ backgroundColor: '#FAF6F0' }}>
          <div className="flex items-center gap-[2cqw]">
            <div className="w-[1.2cqw] h-[7cqw]" style={{ backgroundColor: colors.terracotta }} />
            <div>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.2em', color: colors.inkMuted }}>
                STUDIO DISCLOSURE
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.5 * s}cqw`, color: colors.deepAccent }}>
                {data.slide7.headline}
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-[1.2cqw]">
            {data.slide7.introParagraphs.map((p, idx) => (
              <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2cqw]">
            <div className="col-span-5 p-[2.2cqw]" style={{ backgroundColor: '#EAE1D5' }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.16em', color: colors.deepAccent }}>
                {data.slide7.keyDatesTitle}
              </h3>
              {data.slide7.keyDates.map((d, i) => (
                <p key={i} className="mt-[0.75cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.deepAccent, fontWeight: 600, lineHeight: 1.38 }}>
                  {d}
                </p>
              ))}
            </div>
            <div className="col-span-7 p-[2.2cqw]" style={{ backgroundColor: '#F3ECE2' }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                {data.slide7.orderRequirementsTitle}
              </h3>
              {data.slide7.orderRequirements.map((r, i) => (
                <p key={i} className="mt-[0.75cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                  {r}
                </p>
              ))}
            </div>
          </div>

          <p className="text-center" style={{ fontFamily: headingFont, fontSize: `${2.25 * s}cqw`, fontStyle: 'italic', color: colors.deepAccent }}>
            {data.slide7.closingNote}
          </p>
        </div>
      );
  }
}

/**
 * DESIGN 07 — THE ART MAGAZINE
 * Independent floral editorial publication: masthead rule bars, asymmetrical multi-column grids,
 * dual image layouts, caption numerals (FIG. 01–07) & print journal authority.
 */
export function renderDesign07ArtMagazine(props: ValentineSlideProps): React.ReactNode {
  const {
    slideId,
    data,
    colors,
    headingFont,
    bodyFont,
    headingStyle,
    contentScale,
    placement,
    secondaryPlacement,
  } = props;
  const s = contentScale;
  const tiers = getTiers(data);
  const roseColors = getRoseColors(data);
  const addOns = getAddOns(data);

  const Masthead: React.FC<{ fig: string; section: string }> = ({ fig, section }) => (
    <div className="flex items-center justify-between border-y py-[0.85cqw] shrink-0" style={{ borderColor: colors.deepAccent }}>
      <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.2em', fontWeight: 700, color: colors.deepAccent }}>
        {fig}
      </span>
      <span style={{ fontFamily: headingFont, fontSize: `${2.0 * s}cqw`, fontStyle: 'italic', color: colors.terracotta }}>
        {section}
      </span>
      <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.16em', color: colors.inkMuted }}>
        ISSUE ’27
      </span>
    </div>
  );

  switch (slideId) {
    case 1:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.8cqw] overflow-hidden" style={{ backgroundColor: colors.primarySurface }}>
          <Masthead fig="FIG. 01 / COVER" section="The Valentine Lookbook" />

          <div className="grid grid-cols-12 gap-[2.2cqw] items-end">
            <div className="col-span-8">
              <h1 style={{ ...headingStyle, fontSize: `${7.4 * s}cqw`, lineHeight: 0.92, color: colors.deepAccent }}>
                {data.slide1.headline}
              </h1>
            </div>
            <div className="col-span-4 text-right">
              <span className="block font-bold uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.terracotta }}>
                {data.slide1.subHeadline}
              </span>
              <span className="block mt-[0.3cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, color: colors.inkMuted }}>
                {data.slide1.preOrderStart}
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[1.8cqw]">
            <div className="col-span-8 h-full overflow-hidden border" style={{ borderColor: colors.deepAccent }}>
              <FramedPhoto placement={placement} fallbackPhotoId="all_rose_4bouquet_special" colors={colors} />
            </div>
            <div className="col-span-4 h-full flex flex-col justify-between">
              <div className="h-[62%] overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
                <FramedPhoto placement={secondaryPlacement} fallbackPhotoId="still_life_glass_ribbon" colors={colors} />
              </div>
              <div className="p-[1.5cqw] border-t" style={{ borderColor: colors.deepAccent }}>
                <p style={{ fontFamily: bodyFont, fontSize: `${1.72 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                  {data.slide1.subheading}
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.4cqw] overflow-hidden" style={{ backgroundColor: colors.primarySurface }}>
          <Masthead fig="FIG. 02 / INDEX" section="Stem Menu" />

          <div className="grid grid-cols-12 gap-[2.2cqw] items-end">
            <div className="col-span-8">
              <h2 style={{ ...headingStyle, fontSize: `${4.5 * s}cqw`, color: colors.deepAccent }}>
                {data.slide2.headline}
              </h2>
            </div>
            <div className="col-span-4 text-right">
              <span style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, color: colors.inkMuted }}>
                {data.slide2.subtitle}
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.2cqw]">
            <div className="col-span-8 flex flex-col justify-evenly">
              {tiers.map((tier, idx) => (
                <div key={tier.id} className="flex items-center justify-between border-b py-[0.85cqw]" style={{ borderColor: colors.borderHairline }}>
                  <div className="flex items-baseline gap-[1.3cqw]">
                    <span className="tabular-nums font-mono" style={{ fontSize: `${1.45 * s}cqw`, color: colors.terracotta }}>
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="font-bold tabular-nums" style={{ fontFamily: headingFont, fontSize: `${2.7 * s}cqw`, color: colors.deepAccent }}>
                        {tier.stemCount}
                      </span>
                      <span className="ml-[1cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: colors.inkMuted }}>
                        · {tier.colorRule}
                      </span>
                    </div>
                  </div>
                  <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.5 * s} />
                </div>
              ))}
            </div>

            <div className="col-span-4 flex flex-col justify-between gap-[1.4cqw]">
              <div className="flex-1 min-h-0 overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
                <FramedPhoto placement={placement} fallbackPhotoId="roses_crimson_velvet" colors={colors} />
              </div>
              <div className="p-[1.5cqw] border" style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}>
                <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor={colors.deepAccent} borderColor={colors.borderHairline} scale={s * 0.85} compact />
              </div>
            </div>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.5cqw] overflow-hidden" style={{ backgroundColor: colors.primarySurface }}>
          <Masthead fig="FIG. 03 / CRAFT" section="Finishing & Add-Ons" />

          <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent }}>
            {data.slide3.headline}
          </h2>

          <div className="grid grid-cols-12 gap-[1.8cqw] h-[36cqw]">
            <div className="col-span-6 h-full overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={placement} fallbackPhotoId="still_life_glass_ribbon" colors={colors} />
            </div>
            <div className="col-span-6 h-full overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={secondaryPlacement} fallbackPhotoId="ribbon_babys_breath" colors={colors} />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-[2cqw]">
            {addOns.map((addon, idx) => (
              <div key={addon.id} className="col-span-4 p-[1.8cqw] border" style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}>
                <span className="font-mono uppercase" style={{ fontSize: `${1.35 * s}cqw`, color: colors.terracotta }}>
                  FIG. 03{idx === 0 ? 'A' : 'B'}
                </span>
                <h3 className="mt-[0.4cqw] font-bold" style={{ fontFamily: headingFont, fontSize: `${2.45 * s}cqw`, color: colors.deepAccent }}>
                  {addon.name}
                </h3>
                <span className="block mt-[0.4cqw] tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${2.55 * s}cqw`, color: colors.terracotta }}>
                  {addon.price}
                </span>
              </div>
            ))}
            <div className="col-span-4 p-[1.8cqw] flex flex-col justify-center" style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}>
              <span className="uppercase text-[#F1C3AF] font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.14em' }}>
                Editorial Note
              </span>
              <p className="mt-[0.5cqw]" style={{ fontFamily: headingFont, fontSize: `${2.1 * s}cqw`, fontStyle: 'italic', lineHeight: 1.3 }}>
                {data.slide3.specialNote}
              </p>
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.5cqw] overflow-hidden" style={{ backgroundColor: colors.primarySurface }}>
          <Masthead fig="FIG. 04 / POLICIES" section="Studio Standards" />

          <div className="grid grid-cols-12 gap-[2.4cqw] flex-1 min-h-0">
            <div className="col-span-5 flex flex-col justify-between">
              <div>
                <h2 style={{ ...headingStyle, fontSize: `${4.6 * s}cqw`, color: colors.deepAccent }}>
                  {data.slide4.headline}
                </h2>
                <p className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw`, color: colors.inkMuted, lineHeight: 1.45 }}>
                  {data.slide4.subtitle}
                </p>
              </div>
              <div className="h-[46cqw] overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
                <FramedPhoto placement={placement} fallbackPhotoId="tulips_lilies" colors={colors} />
              </div>
            </div>

            <div className="col-span-7 flex flex-col justify-evenly border-l pl-[2.4cqw]" style={{ borderColor: colors.borderHairline }}>
              {data.slide4.items.map((item, idx) => (
                <div key={idx} className="border-b pb-[1.3cqw]" style={{ borderColor: colors.borderHairline }}>
                  <span className="font-mono font-bold" style={{ fontSize: `${1.5 * s}cqw`, color: colors.terracotta }}>
                    RULE 0{idx + 1}
                  </span>
                  <p className="mt-[0.35cqw]" style={{ fontFamily: bodyFont, fontSize: `${2.12 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.4cqw] overflow-hidden" style={{ backgroundColor: colors.primarySurface }}>
          <Masthead fig="FIG. 05 / DISPATCH" section="How to Reserve" />

          <div className="grid grid-cols-12 gap-[2.2cqw] flex-1 min-h-0">
            <div className="col-span-8 flex flex-col justify-between">
              <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent }}>
                {data.slide5.headline}
              </h2>

              <div className="flex flex-col gap-[1.5cqw]">
                {data.slide5.items.map((step, idx) => (
                  <div key={idx} className="p-[1.8cqw] border" style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}>
                    <span className="font-mono font-bold" style={{ fontSize: `${1.45 * s}cqw`, color: colors.terracotta }}>
                      STEP 0{idx + 1}
                    </span>
                    <p className="mt-[0.4cqw]" style={{ fontFamily: bodyFont, fontSize: `${2.02 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-[1.6cqw] border-t-2 flex items-center justify-between gap-[1.5cqw]" style={{ borderColor: colors.deepAccent }}>
                <div>
                  <span className="block font-mono uppercase" style={{ fontSize: `${1.35 * s}cqw`, color: colors.terracotta }}>
                    {data.slide5.orderFormLabel || 'Order Form Link'}
                  </span>
                  <span className="block font-semibold" style={{ fontFamily: headingFont, fontSize: `${1.95 * s}cqw`, color: colors.deepAccent }}>
                    {data.orderFormUrl || 'Submit form link in bio'}
                  </span>
                </div>
                <span className="font-bold shrink-0" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.deepAccent }}>
                  {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
                </span>
              </div>
            </div>

            <div className="col-span-4 h-full overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={placement} fallbackPhotoId="florist_hands_wrapping" colors={colors} />
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.8cqw] overflow-hidden" style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}>
          <div className="flex items-center justify-between border-y py-[0.8cqw]" style={{ borderColor: 'rgba(241,195,175,0.45)' }}>
            <span className="font-mono" style={{ fontSize: `${1.5 * s}cqw`, color: '#F1C3AF' }}>FIG. 06 / BACK COVER</span>
            <span style={{ fontFamily: headingFont, fontSize: `${2.0 * s}cqw`, fontStyle: 'italic' }}>{data.slide6.preorderDates}</span>
            <span className="font-mono" style={{ fontSize: `${1.5 * s}cqw`, color: '#F1C3AF' }}>G&amp;V ’27</span>
          </div>

          <div className="grid grid-cols-12 gap-[2cqw] h-[44cqw]">
            <div className="col-span-7 h-full overflow-hidden border" style={{ borderColor: '#F1C3AF' }}>
              <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="grand_hundred_bouquet" colors={colors} />
            </div>
            <div className="col-span-5 h-full overflow-hidden border" style={{ borderColor: '#F1C3AF' }}>
              <FramedPhoto placement={placement} fallbackPhotoId="roses_crimson_velvet" colors={colors} />
            </div>
          </div>

          <div className="flex flex-col gap-[0.9cqw]">
            <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, lineHeight: 0.98, color: '#FAF6F0' }}>
              {data.slide6.headline}
            </h2>
            <p style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: '#F1C3AF' }}>
              {data.slide6.subheading} · {data.slide6.rightItems.join(' · ')}
            </p>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.5cqw] overflow-hidden" style={{ backgroundColor: colors.primarySurface }}>
          <Masthead fig="FIG. 07 / COLOPHON" section="Important Information" />

          <h2 style={{ ...headingStyle, fontSize: `${4.3 * s}cqw`, color: colors.deepAccent }}>
            {data.slide7.headline}
          </h2>

          <div className="grid grid-cols-12 gap-[2.4cqw]">
            <div className="col-span-6 flex flex-col gap-[1.1cqw]">
              {data.slide7.introParagraphs.map((p, idx) => (
                <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.0 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
                  {p}
                </p>
              ))}
            </div>
            <div className="col-span-6 flex flex-col justify-between gap-[1.4cqw] border-l pl-[2.2cqw]" style={{ borderColor: colors.borderHairline }}>
              <div>
                <h3 className="font-mono uppercase font-bold" style={{ fontSize: `${1.55 * s}cqw`, color: colors.terracotta }}>
                  {data.slide7.keyDatesTitle}
                </h3>
                {data.slide7.keyDates.map((d, i) => (
                  <p key={i} className="mt-[0.55cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.deepAccent, fontWeight: 600, lineHeight: 1.38 }}>
                    {d}
                  </p>
                ))}
              </div>
              <div className="border-t pt-[1.2cqw]" style={{ borderColor: colors.borderHairline }}>
                <h3 className="font-mono uppercase font-bold" style={{ fontSize: `${1.55 * s}cqw`, color: colors.terracotta }}>
                  {data.slide7.orderRequirementsTitle}
                </h3>
                {data.slide7.orderRequirements.map((r, i) => (
                  <p key={i} className="mt-[0.55cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                    {r}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <p className="border-t pt-[1.2cqw] text-center" style={{ borderColor: colors.deepAccent, fontFamily: headingFont, fontSize: `${2.2 * s}cqw`, fontStyle: 'italic', color: colors.deepAccent }}>
            {data.slide7.closingNote}
          </p>
        </div>
      );
  }
}

/**
 * DESIGN 08 — THE TUSCAN SUNSET
 * Warm Theme B (#48151E / #C88A8E / #F1C3AF / #FDF8F0 / #9E744B):
 * sunlit peach & warm cream color-blocking paired with dusk burgundy contrasts.
 */
export function renderDesign08TuscanSunset(props: ValentineSlideProps): React.ReactNode {
  const {
    slideId,
    data,
    colors,
    headingFont,
    bodyFont,
    scriptFont,
    headingStyle,
    contentScale,
    placement,
    secondaryPlacement,
  } = props;
  const s = contentScale;
  const tiers = getTiers(data);
  const roseColors = getRoseColors(data);
  const addOns = getAddOns(data);
  const peach = '#F1C3AF';
  const dusty = '#C88A8E';
  const burgundy = '#48151E';
  const bronze = '#9E744B';
  const cream = '#FDF8F0';

  switch (slideId) {
    case 1:
      return (
        <div className="flex-1 w-full grid grid-rows-12 overflow-hidden" style={{ backgroundColor: cream }}>
          <div className="row-span-4 p-[3.8cqw] flex flex-col justify-between" style={{ backgroundColor: peach, color: burgundy }}>
            <div className="flex items-center justify-between">
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em' }}>
                {data.slide1.eyebrow}
              </span>
              <span style={{ fontFamily: scriptFont, fontSize: `${3.6 * s}cqw`, color: burgundy, lineHeight: 0.9 }}>
                {data.slide1.subHeadline}
              </span>
            </div>
            <h1 style={{ ...headingStyle, fontSize: `${7.4 * s}cqw`, lineHeight: 0.94, color: burgundy }}>
              {data.slide1.headline}
            </h1>
          </div>

          <div className="row-span-6 relative overflow-hidden">
            <FramedPhoto placement={placement} fallbackPhotoId="roses_ivory_yellow" colors={colors} />
          </div>

          <div className="row-span-2 px-[3.8cqw] flex items-center justify-between" style={{ backgroundColor: burgundy, color: cream }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.9 * s}cqw`, color: peach }}>
              {data.slide1.preOrderStart}
            </span>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.16em' }}>
              {data.slide1.ctaText}
            </span>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.5cqw] overflow-hidden" style={{ backgroundColor: cream }}>
          <div className="p-[2.4cqw] flex items-center justify-between" style={{ backgroundColor: peach, color: burgundy }}>
            <div>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.48 * s}cqw`, letterSpacing: '0.18em' }}>
                {data.slide2.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.3 * s}cqw`, color: burgundy, marginTop: '0.3cqw' }}>
                {data.slide2.headline}
              </h2>
            </div>
            <div className="w-[14cqw] h-[14cqw] overflow-hidden border shrink-0" style={{ borderColor: burgundy }}>
              <FramedPhoto placement={placement} fallbackPhotoId="romantic_blush_urn" colors={colors} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[1.2cqw] flex-1 content-center">
            {tiers.map((tier, idx) => {
              const isWarm = idx % 2 === 0;
              return (
                <div
                  key={tier.id}
                  className="p-[1.6cqw] flex flex-col justify-between gap-[0.45cqw]"
                  style={{
                    backgroundColor: isWarm ? '#F9EAE2' : '#48151E',
                    color: isWarm ? burgundy : cream,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-[1cqw]">
                    <span className="tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${2.85 * s}cqw` }}>
                      {tier.stemCount}
                    </span>
                    <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.5 * s} onDark={!isWarm} />
                  </div>
                  <span style={{ fontFamily: bodyFont, fontSize: `${1.52 * s}cqw`, color: isWarm ? bronze : peach }}>
                    {tier.colorRule}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="p-[1.2cqw] border-t" style={{ borderColor: dusty }}>
            <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor={burgundy} borderColor={bronze} scale={s * 0.92} compact />
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[3.8cqw] gap-[1.8cqw] overflow-hidden" style={{ backgroundColor: burgundy, color: cream }}>
          <div className="flex items-end justify-between border-b pb-[1.2cqw]" style={{ borderColor: peach }}>
            <div>
              <span style={{ fontFamily: scriptFont, fontSize: `${3.6 * s}cqw`, color: peach, lineHeight: 0.9 }}>
                Tuscan Sunset Craft
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.9 * s}cqw`, color: cream }}>
                {data.slide3.headline}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-[2.2cqw] flex-1 min-h-0">
            <div className="col-span-5 h-full overflow-hidden border" style={{ borderColor: peach }}>
              <FramedPhoto placement={placement} fallbackPhotoId="ribbon_babys_breath" colors={colors} />
            </div>

            <div className="col-span-7 flex flex-col justify-between gap-[1.4cqw]">
              {addOns.map((addon, idx) => (
                <div key={addon.id} className="p-[2.2cqw]" style={{ backgroundColor: idx === 0 ? peach : cream, color: burgundy }}>
                  <div className="flex items-baseline justify-between gap-[1cqw]">
                    <span className="font-bold" style={{ fontFamily: headingFont, fontSize: `${2.8 * s}cqw` }}>
                      {addon.name}
                    </span>
                    <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.8 * s}cqw`, color: bronze }}>
                      {addon.price}
                    </span>
                  </div>
                  {addon.detail && (
                    <p className="mt-[0.45cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.8 * s}cqw`, lineHeight: 1.38 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              ))}

              {data.slide3.specialNote && (
                <div className="p-[2cqw] border" style={{ borderColor: peach, backgroundColor: 'rgba(241, 195, 175, 0.14)' }}>
                  <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.16em', color: peach }}>
                    50+ Bouquet Included
                  </span>
                  <p className="mt-[0.4cqw]" style={{ fontFamily: headingFont, fontSize: `${2.25 * s}cqw`, color: cream, fontStyle: 'italic' }}>
                    {data.slide3.specialNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4cqw] gap-[1.6cqw] overflow-hidden" style={{ backgroundColor: cream }}>
          <div className="p-[2.4cqw] flex items-center justify-between" style={{ backgroundColor: burgundy, color: cream }}>
            <div>
              <span className="uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.2em', color: peach }}>
                {data.slide4.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.7 * s}cqw`, color: cream }}>
                {data.slide4.headline}
              </h2>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-evenly gap-[1.1cqw]">
            {data.slide4.items.map((item, idx) => (
              <div
                key={idx}
                className="p-[1.8cqw] flex items-center gap-[2cqw]"
                style={{
                  backgroundColor: idx % 2 === 0 ? '#F9EAE2' : '#F3D8CB',
                  color: burgundy,
                }}
              >
                <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${3.0 * s}cqw`, color: burgundy }}>
                  0{idx + 1}
                </span>
                <p style={{ fontFamily: bodyFont, fontSize: `${2.12 * s}cqw`, lineHeight: 1.38 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex-1 w-full flex flex-col justify-between overflow-hidden" style={{ backgroundColor: cream }}>
          <div className="p-[3.8cqw] flex items-center justify-between" style={{ backgroundColor: peach, color: burgundy }}>
            <div>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.18em' }}>
                {data.slide5.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: burgundy }}>
                {data.slide5.headline}
              </h2>
            </div>
            <div className="w-[14cqw] h-[14cqw] overflow-hidden border shrink-0" style={{ borderColor: burgundy }}>
              <FramedPhoto placement={placement} fallbackPhotoId="still_life_glass_ribbon" colors={colors} />
            </div>
          </div>

          <div className="p-[3.8cqw] flex-1 flex flex-col justify-evenly gap-[1.3cqw]">
            {data.slide5.items.map((step, idx) => (
              <div key={idx} className="flex items-start gap-[1.8cqw] border-b pb-[1.1cqw]" style={{ borderColor: dusty }}>
                <span className="px-[1.2cqw] py-[0.3cqw] font-bold shrink-0" style={{ backgroundColor: burgundy, color: peach, fontFamily: bodyFont, fontSize: `${1.75 * s}cqw` }}>
                  0{idx + 1}
                </span>
                <p style={{ fontFamily: bodyFont, fontSize: `${2.08 * s}cqw`, color: burgundy, lineHeight: 1.4 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="px-[3.8cqw] py-[2.2cqw] flex items-center justify-between gap-[2cqw]" style={{ backgroundColor: burgundy, color: cream }}>
            <div>
              <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.16em', color: peach }}>
                {data.slide5.orderFormLabel || 'Order Form Link'}
              </span>
              <span className="block mt-[0.3cqw]" style={{ fontFamily: headingFont, fontSize: `${2.05 * s}cqw` }}>
                {data.orderFormUrl || 'Submit form link in bio'}
              </span>
            </div>
            <span className="font-semibold shrink-0" style={{ fontFamily: bodyFont, fontSize: `${1.7 * s}cqw`, color: peach }}>
              {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
            </span>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full grid grid-cols-12 overflow-hidden" style={{ backgroundColor: peach, color: burgundy }}>
          <div className="col-span-6 p-[4cqw] flex flex-col justify-between" style={{ backgroundColor: burgundy, color: cream }}>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.22em', color: peach }}>
              {data.slide6.preorderDates}
            </span>
            <div>
              <h2 style={{ ...headingStyle, fontSize: `${5.5 * s}cqw`, lineHeight: 0.96, color: cream }}>
                {data.slide6.headline}
              </h2>
              <p className="mt-[1.4cqw]" style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: peach, lineHeight: 1.45 }}>
                {data.slide6.subheading}
              </p>
            </div>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, color: cream }}>
              {data.slide6.rightItems.join(' · ')}
            </span>
          </div>

          <div className="col-span-6 p-[2.6cqw] flex items-center justify-center">
            <div className="w-full h-full overflow-hidden border-2" style={{ borderColor: burgundy }}>
              <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="roses_crimson_velvet" colors={colors} />
            </div>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4cqw] overflow-hidden" style={{ backgroundColor: cream }}>
          <div className="p-[2cqw] flex items-baseline justify-between" style={{ backgroundColor: peach, color: burgundy }}>
            <h2 style={{ ...headingStyle, fontSize: `${4.3 * s}cqw` }}>
              {data.slide7.headline}
            </h2>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, letterSpacing: '0.16em' }}>
              TUSCAN SUNSET
            </span>
          </div>

          <div className="flex flex-col gap-[1.15cqw]">
            {data.slide7.introParagraphs.map((p, idx) => (
              <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.04 * s}cqw`, color: burgundy, lineHeight: 1.42 }}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2cqw]">
            <div className="col-span-5 p-[2.2cqw]" style={{ backgroundColor: burgundy, color: cream }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.16em', color: peach }}>
                {data.slide7.keyDatesTitle}
              </h3>
              {data.slide7.keyDates.map((d, i) => (
                <p key={i} className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, lineHeight: 1.38 }}>
                  {d}
                </p>
              ))}
            </div>
            <div className="col-span-7 p-[2.2cqw]" style={{ backgroundColor: '#F9EAE2', color: burgundy }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.16em', color: bronze }}>
                {data.slide7.orderRequirementsTitle}
              </h3>
              {data.slide7.orderRequirements.map((r, i) => (
                <p key={i} className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, lineHeight: 1.38 }}>
                  {r}
                </p>
              ))}
            </div>
          </div>

          <p className="text-center" style={{ fontFamily: headingFont, fontSize: `${2.2 * s}cqw`, fontStyle: 'italic', color: burgundy }}>
            {data.slide7.closingNote}
          </p>
        </div>
      );
  }
}

/**
 * DESIGN 09 — THE STILL-LIFE ATELIER
 * Workbench floral craftsmanship: ribbed glass vessels, linen paper sheets, florist shears,
 * satin ribbons, tactile botanical materials storytelling.
 */
export function renderDesign09StillLifeAtelier(props: ValentineSlideProps): React.ReactNode {
  const {
    slideId,
    data,
    colors,
    headingFont,
    bodyFont,
    headingStyle,
    contentScale,
    placement,
    secondaryPlacement,
  } = props;
  const s = contentScale;
  const tiers = getTiers(data);
  const roseColors = getRoseColors(data);
  const addOns = getAddOns(data);

  switch (slideId) {
    case 1:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4cqw] overflow-hidden" style={{ backgroundColor: '#F4EDE2' }}>
          <div className="flex items-center justify-between border-b pb-[1cqw]" style={{ borderColor: colors.deepAccent }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.inkMuted }}>
              {data.slide1.eyebrow}
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: colors.deepAccent, fontWeight: 700 }}>
              STUDIO WORKBENCH
            </span>
          </div>

          <div className="flex-1 min-h-0 my-[1.8cqw] grid grid-cols-12 gap-[2.2cqw] items-stretch">
            <div className="col-span-7 h-full overflow-hidden border" style={{ borderColor: colors.metallicAccent }}>
              <FramedPhoto placement={placement} fallbackPhotoId="still_life_glass_ribbon" colors={colors} />
            </div>
            <div className="col-span-5 flex flex-col justify-between p-[2.2cqw] border" style={{ backgroundColor: '#FAF6F0', borderColor: colors.borderHairline }}>
              <div>
                <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                  {data.slide1.subHeadline}
                </span>
                <h1 className="mt-[0.8cqw]" style={{ ...headingStyle, fontSize: `${5.6 * s}cqw`, lineHeight: 0.96, color: colors.deepAccent }}>
                  {data.slide1.headline}
                </h1>
              </div>
              <p style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.45 }}>
                {data.slide1.subheading}
              </p>
              <div className="border-t pt-[1.2cqw]" style={{ borderColor: colors.borderHairline }}>
                <span className="block font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.deepAccent }}>
                  {data.slide1.preOrderStart}
                </span>
                <span className="block mt-[0.3cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: colors.terracotta }}>
                  {data.slide1.ctaText}
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4cqw] gap-[1.4cqw] overflow-hidden" style={{ backgroundColor: '#F4EDE2' }}>
          <div className="grid grid-cols-12 gap-[2cqw] items-center">
            <div className="col-span-4 h-[19cqw] overflow-hidden border" style={{ borderColor: colors.metallicAccent }}>
              <FramedPhoto placement={placement} fallbackPhotoId="florist_hands_wrapping" colors={colors} />
            </div>
            <div className="col-span-8">
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.18em', color: colors.terracotta }}>
                {data.slide2.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.5 * s}cqw`, color: colors.deepAccent, marginTop: '0.3cqw' }}>
                {data.slide2.headline}
              </h2>
            </div>
          </div>

          <div className="p-[2.2cqw] border flex-1 flex flex-col justify-evenly" style={{ backgroundColor: '#FAF6F0', borderColor: colors.borderHairline }}>
            {tiers.map((tier) => (
              <div key={tier.id} className="flex items-center justify-between border-b py-[0.8cqw]" style={{ borderColor: colors.borderHairline }}>
                <div>
                  <span className="tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${2.75 * s}cqw`, color: colors.deepAccent }}>
                    {tier.stemCount}
                  </span>
                  <span className="ml-[1.2cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, color: colors.inkMuted }}>
                    — {tier.colorRule}
                  </span>
                </div>
                <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.55 * s} />
              </div>
            ))}
          </div>

          <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor={colors.deepAccent} borderColor={colors.borderHairline} scale={s * 0.9} compact />
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4cqw] gap-[1.8cqw] overflow-hidden" style={{ backgroundColor: '#FAF6F0' }}>
          <div className="flex items-end justify-between border-b pb-[1.2cqw]" style={{ borderColor: colors.deepAccent }}>
            <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent }}>
              {data.slide3.headline}
            </h2>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
              RIBBON &amp; LINEN
            </span>
          </div>

          <div className="grid grid-cols-12 gap-[2.2cqw] flex-1 min-h-0">
            <div className="col-span-6 h-full overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={placement} fallbackPhotoId="ribbon_babys_breath" colors={colors} />
            </div>
            <div className="col-span-6 flex flex-col justify-between gap-[1.5cqw]">
              {addOns.map((addon) => (
                <div key={addon.id} className="p-[2cqw] border" style={{ backgroundColor: '#F4EDE2', borderColor: colors.metallicAccent }}>
                  <div className="flex items-baseline justify-between gap-[1cqw]">
                    <span className="font-bold" style={{ fontFamily: headingFont, fontSize: `${2.7 * s}cqw`, color: colors.deepAccent }}>
                      {addon.name}
                    </span>
                    <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.7 * s}cqw`, color: colors.terracotta }}>
                      {addon.price}
                    </span>
                  </div>
                  {addon.detail && (
                    <p className="mt-[0.5cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.8 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              ))}
              {data.slide3.specialNote && (
                <div className="p-[2cqw] border-l-4" style={{ backgroundColor: colors.deepAccent, borderColor: colors.metallicAccent, color: '#FAF6F0' }}>
                  <p style={{ fontFamily: headingFont, fontSize: `${2.25 * s}cqw`, fontStyle: 'italic' }}>
                    {data.slide3.specialNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full grid grid-cols-12 gap-[2.4cqw] p-[4cqw] overflow-hidden" style={{ backgroundColor: '#F4EDE2' }}>
          <div className="col-span-7 p-[3cqw] border flex flex-col justify-between" style={{ backgroundColor: '#FAF6F0', borderColor: colors.borderHairline }}>
            <div>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.18em', color: colors.terracotta }}>
                {data.slide4.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.7 * s}cqw`, color: colors.deepAccent, marginTop: '0.4cqw' }}>
                {data.slide4.headline}
              </h2>
            </div>

            <div className="flex-1 flex flex-col justify-evenly py-[1cqw]">
              {data.slide4.items.map((item, idx) => (
                <div key={idx} className="flex items-baseline gap-[1.6cqw] border-b pb-[1.1cqw]" style={{ borderColor: colors.borderHairline }}>
                  <span className="font-bold tabular-nums shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.65 * s}cqw`, color: colors.terracotta }}>
                    {idx + 1}.
                  </span>
                  <p style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 h-full overflow-hidden border" style={{ borderColor: colors.metallicAccent }}>
            <FramedPhoto placement={placement} fallbackPhotoId="roses_crimson_velvet" colors={colors} />
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4cqw] overflow-hidden" style={{ backgroundColor: '#F4EDE2' }}>
          <div className="p-[3.4cqw] border flex-1 flex flex-col justify-between" style={{ backgroundColor: '#FAF6F0', borderColor: colors.deepAccent }}>
            <div className="flex items-end justify-between border-b pb-[1.3cqw]" style={{ borderColor: colors.deepAccent }}>
              <div>
                <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.18em', color: colors.terracotta }}>
                  WORKBENCH ORDER SLIP
                </span>
                <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent }}>
                  {data.slide5.headline}
                </h2>
              </div>
              <div className="w-[14cqw] h-[10cqw] overflow-hidden border shrink-0" style={{ borderColor: colors.borderHairline }}>
                <FramedPhoto placement={placement} fallbackPhotoId="romantic_blush_urn" colors={colors} />
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-evenly py-[1cqw]">
              {data.slide5.items.map((step, idx) => (
                <div key={idx} className="flex items-start gap-[1.8cqw]">
                  <span className="px-[1.1cqw] py-[0.3cqw] border font-bold shrink-0" style={{ borderColor: colors.deepAccent, color: colors.deepAccent, fontFamily: headingFont, fontSize: `${2.1 * s}cqw` }}>
                    0{idx + 1}
                  </span>
                  <p style={{ fontFamily: bodyFont, fontSize: `${2.08 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-[1.8cqw] border-t-2 flex items-center justify-between gap-[1.8cqw]" style={{ borderColor: colors.deepAccent, backgroundColor: '#F4EDE2' }}>
              <div>
                <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, color: colors.terracotta }}>
                  {data.slide5.orderFormLabel || 'Order Form Link'}
                </span>
                <span className="block mt-[0.25cqw] font-bold" style={{ fontFamily: headingFont, fontSize: `${2.0 * s}cqw`, color: colors.deepAccent }}>
                  {data.orderFormUrl || 'Provided in bio link · 24h invoice'}
                </span>
              </div>
              <span className="font-semibold shrink-0" style={{ fontFamily: bodyFont, fontSize: `${1.68 * s}cqw`, color: colors.deepAccent }}>
                {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
              </span>
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.5cqw] overflow-hidden" style={{ backgroundColor: '#F4EDE2' }}>
          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.4cqw] items-center">
            <div className="col-span-6 h-full overflow-hidden border" style={{ borderColor: colors.metallicAccent }}>
              <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="couture_crimson_stone" colors={colors} />
            </div>
            <div className="col-span-6 flex flex-col gap-[2cqw]">
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', color: colors.terracotta }}>
                {data.slide6.preorderDates}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, lineHeight: 1.0, color: colors.deepAccent }}>
                {data.slide6.headline}
              </h2>
              <p style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.45 }}>
                {data.slide6.subheading}
              </p>
              <div className="border-t pt-[1.4cqw]" style={{ borderColor: colors.deepAccent }}>
                <span className="block font-semibold" style={{ fontFamily: bodyFont, fontSize: `${1.8 * s}cqw`, color: colors.deepAccent }}>
                  {data.slide6.rightItems.join(' · ')}
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden" style={{ backgroundColor: '#FAF6F0' }}>
          <div className="border-b-2 pb-[1.3cqw] flex items-baseline justify-between" style={{ borderColor: colors.deepAccent }}>
            <h2 style={{ ...headingStyle, fontSize: `${4.4 * s}cqw`, color: colors.deepAccent }}>
              {data.slide7.headline}
            </h2>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
              STILL-LIFE ATELIER
            </span>
          </div>

          <div className="flex flex-col gap-[1.2cqw]">
            {data.slide7.introParagraphs.map((p, idx) => (
              <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2.2cqw] p-[2.4cqw] border" style={{ backgroundColor: '#F4EDE2', borderColor: colors.borderHairline }}>
            <div className="col-span-5 flex flex-col gap-[0.8cqw]">
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.15em', color: colors.terracotta }}>
                {data.slide7.keyDatesTitle}
              </h3>
              {data.slide7.keyDates.map((d, i) => (
                <p key={i} style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.deepAccent, fontWeight: 600, lineHeight: 1.38 }}>
                  {d}
                </p>
              ))}
            </div>
            <div className="col-span-7 flex flex-col gap-[0.8cqw] border-l pl-[2cqw]" style={{ borderColor: colors.borderHairline }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.15em', color: colors.terracotta }}>
                {data.slide7.orderRequirementsTitle}
              </h3>
              {data.slide7.orderRequirements.map((r, i) => (
                <p key={i} style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                  {r}
                </p>
              ))}
            </div>
          </div>

          <p className="text-center" style={{ fontFamily: headingFont, fontSize: `${2.2 * s}cqw`, fontStyle: 'italic', color: colors.deepAccent }}>
            {data.slide7.closingNote}
          </p>
        </div>
      );
  }
}

/**
 * DESIGN 10 — THE STATEMENT COLLECTION
 * Flagship commanding visual identity: monumental typography + dramatic 100-rose collection scale.
 */
export function renderDesign10StatementCollection(props: ValentineSlideProps): React.ReactNode {
  const {
    slideId,
    data,
    colors,
    headingFont,
    bodyFont,
    headingStyle,
    contentScale,
    scrimAlpha,
    placement,
    secondaryPlacement,
  } = props;
  const s = contentScale;
  const tiers = getTiers(data);
  const roseColors = getRoseColors(data);
  const addOns = getAddOns(data);

  switch (slideId) {
    case 1:
      return (
        <div className="flex-1 w-full relative flex flex-col justify-between p-[4.4cqw] overflow-hidden" style={{ backgroundColor: '#1E060B' }}>
          <div className="absolute inset-0">
            <FramedPhoto placement={placement} fallbackPhotoId="grand_hundred_bouquet" colors={colors} />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, rgba(24,5,9,0.72) 0%, rgba(24,5,9,0.16) 44%, rgba(24,5,9,${Math.min(
                  0.94,
                  scrimAlpha + 0.36
                )}) 90%)`,
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col gap-[0.8cqw]">
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.24em', color: '#F1C3AF' }}>
              {data.slide1.eyebrow}
            </span>
            <h1 className="uppercase" style={{ ...headingStyle, fontSize: `${9.2 * s}cqw`, lineHeight: 0.9, color: '#FDF8F0' }}>
              {data.slide1.headline}
            </h1>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-[2.5cqw] pt-[2cqw] border-t" style={{ borderColor: 'rgba(241,195,175,0.45)' }}>
            <div>
              <span className="block uppercase font-extrabold" style={{ fontFamily: bodyFont, fontSize: `${2.8 * s}cqw`, color: '#F1C3AF', letterSpacing: '0.08em' }}>
                {data.slide1.subHeadline}
              </span>
              <p className="mt-[0.5cqw]" style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: '#FDF8F0', maxWidth: '56cqw', lineHeight: 1.4 }}>
                {data.slide1.subheading}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="block font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, color: '#F1C3AF' }}>
                {data.slide1.preOrderStart}
              </span>
              <span className="block mt-[0.3cqw] uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: '#FDF8F0' }}>
                {data.slide1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4cqw] gap-[1.5cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="flex items-end justify-between border-b-2 pb-[1.2cqw]" style={{ borderColor: colors.deepAccent }}>
            <div>
              <span className="tabular-nums font-extrabold block" style={{ fontFamily: headingFont, fontSize: `${5.6 * s}cqw`, lineHeight: 0.88, color: colors.terracotta }}>
                25—200
              </span>
              <h2 className="mt-[0.4cqw]" style={{ ...headingStyle, fontSize: `${3.9 * s}cqw`, color: colors.deepAccent }}>
                {data.slide2.headline}
              </h2>
            </div>
            <div className="w-[15cqw] h-[13cqw] overflow-hidden border shrink-0" style={{ borderColor: colors.deepAccent }}>
              <FramedPhoto placement={placement} fallbackPhotoId="all_rose_4bouquet_special" colors={colors} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[1.2cqw] flex-1 content-center">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="p-[1.6cqw] flex flex-col justify-between gap-[0.45cqw]"
                style={{ backgroundColor: colors.deepAccent, color: '#FDF8F0' }}
              >
                <div className="flex items-baseline justify-between gap-[1cqw]">
                  <span className="tabular-nums font-extrabold" style={{ fontFamily: headingFont, fontSize: `${2.85 * s}cqw`, color: '#FDF8F0' }}>
                    {tier.stemCount}
                  </span>
                  <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.5 * s} onDark />
                </div>
                <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, color: '#F1C3AF' }}>
                  {tier.colorRule}
                </span>
              </div>
            ))}
          </div>

          <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor={colors.deepAccent} borderColor={colors.borderHairline} scale={s * 0.92} compact />
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] gap-[1.8cqw] overflow-hidden" style={{ backgroundColor: colors.deepAccent, color: '#FDF8F0' }}>
          <div>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', color: '#F1C3AF' }}>
              STATEMENT PERKS &amp; ADD-ONS
            </span>
            <h2 style={{ ...headingStyle, fontSize: `${4.9 * s}cqw`, color: '#FDF8F0', marginTop: '0.4cqw' }}>
              {data.slide3.headline}
            </h2>
          </div>

          {data.slide3.specialNote && (
            <div className="p-[2.6cqw] flex items-center justify-between gap-[2cqw]" style={{ backgroundColor: '#F1C3AF', color: '#2B080E' }}>
              <span className="tabular-nums font-extrabold shrink-0" style={{ fontFamily: headingFont, fontSize: `${6.2 * s}cqw`, lineHeight: 0.9 }}>
                50+
              </span>
              <p className="font-bold" style={{ fontFamily: bodyFont, fontSize: `${2.25 * s}cqw`, lineHeight: 1.32 }}>
                {data.slide3.specialNote}
              </p>
            </div>
          )}

          <div className="grid grid-cols-12 gap-[2cqw] flex-1 min-h-0">
            <div className="col-span-5 h-full overflow-hidden border" style={{ borderColor: '#F1C3AF' }}>
              <FramedPhoto placement={placement} fallbackPhotoId="ribbon_babys_breath" colors={colors} />
            </div>
            <div className="col-span-7 flex flex-col justify-between gap-[1.4cqw]">
              {addOns.map((addon) => (
                <div key={addon.id} className="p-[2cqw] border" style={{ borderColor: 'rgba(241,195,175,0.45)', backgroundColor: 'rgba(255,255,255,0.06)' }}>
                  <div className="flex items-baseline justify-between gap-[1cqw]">
                    <span className="font-bold" style={{ fontFamily: headingFont, fontSize: `${2.7 * s}cqw`, color: '#FDF8F0' }}>
                      {addon.name}
                    </span>
                    <span className="tabular-nums font-extrabold shrink-0" style={{ fontFamily: bodyFont, fontSize: `${2.8 * s}cqw`, color: '#F1C3AF' }}>
                      {addon.price}
                    </span>
                  </div>
                  {addon.detail && (
                    <p className="mt-[0.5cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.78 * s}cqw`, color: 'rgba(253,248,240,0.84)', lineHeight: 1.38 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="flex items-end justify-between border-b-2 pb-[1.3cqw]" style={{ borderColor: colors.deepAccent }}>
            <h2 style={{ ...headingStyle, fontSize: `${5.1 * s}cqw`, color: colors.deepAccent }}>
              {data.slide4.headline}
            </h2>
            <div className="w-[14cqw] h-[10cqw] overflow-hidden shrink-0">
              <FramedPhoto placement={placement} fallbackPhotoId="sculptural_burgundy_vase" colors={colors} />
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-evenly py-[1cqw]">
            {data.slide4.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-[2.2cqw] p-[1.7cqw] border" style={{ backgroundColor: '#F8EBE0', borderColor: colors.borderHairline }}>
                <span className="px-[1.2cqw] py-[0.5cqw] font-extrabold tabular-nums shrink-0" style={{ backgroundColor: colors.deepAccent, color: '#F1C3AF', fontFamily: bodyFont, fontSize: `${2.1 * s}cqw` }}>
                  0{idx + 1}
                </span>
                <p className="font-medium" style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] gap-[1.5cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="p-[2.4cqw] flex items-center justify-between" style={{ backgroundColor: colors.deepAccent, color: '#FDF8F0' }}>
            <div>
              <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.48 * s}cqw`, letterSpacing: '0.2em', color: '#F1C3AF' }}>
                {data.slide5.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: '#FDF8F0' }}>
                {data.slide5.headline}
              </h2>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-evenly gap-[1.2cqw]">
            {data.slide5.items.map((step, idx) => (
              <div key={idx} className="flex items-center gap-[2cqw] p-[1.8cqw] border-l-4" style={{ backgroundColor: '#F8EBE0', borderColor: colors.deepAccent }}>
                <span className="tabular-nums font-extrabold shrink-0" style={{ fontFamily: headingFont, fontSize: `${3.6 * s}cqw`, color: colors.terracotta }}>
                  0{idx + 1}
                </span>
                <p style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="p-[2cqw] flex items-center justify-between gap-[2cqw]" style={{ backgroundColor: colors.deepAccent, color: '#FDF8F0' }}>
            <div>
              <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.16em', color: '#F1C3AF' }}>
                {data.slide5.orderFormLabel || 'Order Form Link'}
              </span>
              <span className="block mt-[0.3cqw] font-bold" style={{ fontFamily: headingFont, fontSize: `${2.05 * s}cqw` }}>
                {data.orderFormUrl || 'Reserve via link in bio'}
              </span>
            </div>
            <span className="font-bold shrink-0" style={{ fontFamily: bodyFont, fontSize: `${1.72 * s}cqw`, color: '#F1C3AF' }}>
              {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
            </span>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full relative flex flex-col justify-between p-[4.5cqw] overflow-hidden" style={{ backgroundColor: '#2B080E' }}>
          <div className="absolute inset-0">
            <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="red_obsession_roses" colors={colors} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(36,7,12,0.72) 0%, rgba(36,7,12,0.38) 50%, rgba(36,7,12,0.92) 92%)' }} />
          </div>

          <div className="relative z-10 flex justify-between items-center border-b pb-[1.2cqw]" style={{ borderColor: 'rgba(241,195,175,0.45)' }}>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.22em', color: '#F1C3AF' }}>
              {data.slide6.preorderDates}
            </span>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: '#FDF8F0' }}>
              25–200 ROSES
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-[1.5cqw]">
            <h2 className="uppercase" style={{ ...headingStyle, fontSize: `${7.0 * s}cqw`, lineHeight: 0.92, color: '#FDF8F0' }}>
              {data.slide6.headline}
            </h2>
            <p style={{ fontFamily: bodyFont, fontSize: `${2.2 * s}cqw`, color: '#F1C3AF', lineHeight: 1.4 }}>
              {data.slide6.subheading} · {data.slide6.rightItems.join(' · ')}
            </p>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="border-b-4 pb-[1.2cqw] flex items-baseline justify-between" style={{ borderColor: colors.deepAccent }}>
            <h2 className="uppercase" style={{ ...headingStyle, fontSize: `${4.3 * s}cqw`, color: colors.deepAccent }}>
              {data.slide7.headline}
            </h2>
            <span className="uppercase font-extrabold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
              FLAGSHIP NOTICE
            </span>
          </div>

          <div className="flex flex-col gap-[1.15cqw]">
            {data.slide7.introParagraphs.map((p, idx) => (
              <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.04 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2cqw]">
            <div className="col-span-5 p-[2.2cqw]" style={{ backgroundColor: colors.deepAccent, color: '#FDF8F0' }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.62 * s}cqw`, letterSpacing: '0.16em', color: '#F1C3AF' }}>
                {data.slide7.keyDatesTitle}
              </h3>
              {data.slide7.keyDates.map((d, i) => (
                <p key={i} className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, lineHeight: 1.38 }}>
                  {d}
                </p>
              ))}
            </div>
            <div className="col-span-7 p-[2.2cqw] border-2" style={{ borderColor: colors.deepAccent, backgroundColor: '#F8EBE0' }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.62 * s}cqw`, letterSpacing: '0.16em', color: colors.deepAccent }}>
                {data.slide7.orderRequirementsTitle}
              </h3>
              {data.slide7.orderRequirements.map((r, i) => (
                <p key={i} className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                  {r}
                </p>
              ))}
            </div>
          </div>

          <p className="text-center font-semibold" style={{ fontFamily: headingFont, fontSize: `${2.2 * s}cqw`, fontStyle: 'italic', color: colors.deepAccent }}>
            {data.slide7.closingNote}
          </p>
        </div>
      );
  }
}
