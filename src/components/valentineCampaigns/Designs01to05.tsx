import React from 'react';
import {
  FramedPhoto,
  PainterlyPlate,
  PriceSlot,
  SwatchRow,
  ValentineSlideProps,
  getAddOns,
  getRoseColors,
  getTiers,
} from './shared';

/**
 * DESIGN 01 — THE COUTURE CAMPAIGN
 * Fashion-house editorial: oversized timeless typography, dramatic velvet close-ups,
 * deep burgundy (#5D1F28), warm ivory (#FAF6F0) and restrained antique-gold hairlines.
 */
export function renderDesign01CoutureCampaign(props: ValentineSlideProps): React.ReactNode {
  const {
    slideId,
    data,
    colors,
    headingFont,
    bodyFont,
    scriptFont,
    headingStyle,
    bodyWeight,
    contentScale,
    scrimAlpha,
    placement,
    secondaryPlacement,
    illustration,
  } = props;
  const s = contentScale;
  const tiers = getTiers(data);
  const roseColors = getRoseColors(data);
  const addOns = getAddOns(data);
  const gold = colors.metallicAccent;

  switch (slideId) {
    case 1:
      return (
        <div
          className="flex-1 w-full relative flex flex-col justify-between p-[4.5cqw] overflow-hidden"
          style={{ backgroundColor: '#2A0B11' }}
        >
          <div className="absolute inset-0">
            <FramedPhoto
              placement={placement}
              illustration={illustration}
              fallbackPhotoId="couture_crimson_stone"
              colors={colors}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, rgba(28,7,11,0.58) 0%, rgba(28,7,11,0.18) 38%, rgba(24,5,9,${Math.min(
                  0.94,
                  scrimAlpha + 0.34
                )}) 88%)`,
              }}
            />
          </div>

          <div
            className="relative z-10 flex items-center justify-between border-b pb-[1.4cqw]"
            style={{ borderColor: 'rgba(250, 246, 240, 0.28)' }}
          >
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: `${1.65 * s}cqw`,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#F1C3AF',
                fontWeight: 600,
              }}
            >
              {data.slide1.eyebrow}
            </span>
            <span
              style={{
                fontFamily: headingFont,
                fontSize: `${1.9 * s}cqw`,
                fontStyle: 'italic',
                color: '#FAF6F0',
              }}
            >
              {data.slide1.preOrderStart}
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-[1.4cqw] pt-[6cqw]">
            <span
              style={{
                fontFamily: scriptFont,
                fontSize: `${5.0 * s}cqw`,
                color: '#F1C3AF',
                lineHeight: 0.92,
                textShadow: '0 2px 14px rgba(18,4,8,0.85)',
              }}
            >
              {data.slide1.subHeadline}
            </span>
            <h1
              className="uppercase break-words"
              style={{
                ...headingStyle,
                fontSize: `${9.4 * s}cqw`,
                lineHeight: 0.92,
                letterSpacing: '0.02em',
                color: '#FAF6F0',
                textShadow: '0 2px 18px rgba(18,4,8,0.65)',
              }}
            >
              {data.slide1.headline}
            </h1>
            <div className="flex items-end justify-between gap-[3cqw] pt-[1.2cqw] border-t" style={{ borderColor: gold }}>
              <p
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${2.25 * s}cqw`,
                  color: 'rgba(250, 246, 240, 0.9)',
                  lineHeight: 1.4,
                  maxWidth: '62%',
                }}
              >
                {data.slide1.subheading}
              </p>
              <span
                className="px-[2.2cqw] py-[1.0cqw] border uppercase shrink-0"
                style={{
                  borderColor: gold,
                  backgroundColor: 'rgba(42,11,17,0.72)',
                  fontFamily: bodyFont,
                  fontSize: `${1.75 * s}cqw`,
                  letterSpacing: '0.16em',
                  color: '#FAF6F0',
                  fontWeight: 600,
                }}
              >
                {data.slide1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div
          className="flex-1 w-full grid grid-cols-12 overflow-hidden"
          style={{ backgroundColor: colors.primarySurface }}
        >
          <div
            className="col-span-4 h-full flex flex-col justify-between p-[3.2cqw]"
            style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}
          >
            <div className="flex flex-col gap-[1cqw]">
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.55 * s}cqw`,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#F1C3AF',
                }}
              >
                COLLECTION ’27
              </span>
              <h2
                style={{
                  ...headingStyle,
                  fontSize: `${4.6 * s}cqw`,
                  lineHeight: 1.0,
                  color: '#FAF6F0',
                }}
              >
                {data.slide2.headline}
              </h2>
              <p
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.85 * s}cqw`,
                  color: 'rgba(250,246,240,0.8)',
                  lineHeight: 1.4,
                }}
              >
                {data.slide2.subtitle}
              </p>
            </div>
            <div className="w-full h-[38cqw] overflow-hidden border" style={{ borderColor: gold }}>
              <FramedPhoto
                placement={placement}
                fallbackPhotoId="grand_hundred_bouquet"
                colors={colors}
              />
            </div>
            <div className="pt-[1.2cqw] border-t" style={{ borderColor: 'rgba(241,195,175,0.28)' }}>
              <span
                className="block mb-[0.7cqw]"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.5 * s}cqw`,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#F1C3AF',
                }}
              >
                Available Shades
              </span>
              <SwatchRow
                roseColors={roseColors}
                bodyFont={bodyFont}
                textColor="#FAF6F0"
                borderColor="rgba(250,246,240,0.35)"
                scale={s * 0.92}
                compact
              />
            </div>
          </div>

          <div className="col-span-8 p-[4cqw] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b pb-[1.2cqw]" style={{ borderColor: colors.deepAccent }}>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.65 * s}cqw`,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: colors.inkMuted,
                  fontWeight: 600,
                }}
              >
                Stem Tier &amp; Inclusion
              </span>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.65 * s}cqw`,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: colors.deepAccent,
                  fontWeight: 700,
                }}
              >
                Preorder Price
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-evenly py-[0.6cqw]">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex items-baseline justify-between gap-[2cqw] border-b py-[1.05cqw]"
                  style={{ borderColor: colors.borderHairline }}
                >
                  <div className="min-w-0">
                    <span
                      className="block tabular-nums"
                      style={{
                        fontFamily: headingFont,
                        fontSize: `${3.05 * s}cqw`,
                        fontWeight: 700,
                        color: colors.deepAccent,
                        lineHeight: 1.08,
                      }}
                    >
                      {tier.stemCount}
                    </span>
                    <span
                      className="block"
                      style={{
                        fontFamily: bodyFont,
                        fontSize: `${1.65 * s}cqw`,
                        color: colors.inkMuted,
                      }}
                    >
                      {tier.colorRule}
                    </span>
                  </div>
                  <PriceSlot
                    price={tier.price}
                    colors={colors}
                    fontFamily={headingFont}
                    sizeCqw={2.9 * s}
                  />
                </div>
              ))}
            </div>

            {data.slide2.colorNote && (
              <p
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.7 * s}cqw`,
                  color: colors.inkMuted,
                  fontStyle: 'italic',
                }}
              >
                {data.slide2.colorNote}
              </p>
            )}
          </div>
        </div>
      );

    case 3:
      return (
        <div
          className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] gap-[2.2cqw]"
          style={{ backgroundColor: colors.primarySurface }}
        >
          <div className="flex items-end justify-between border-b pb-[1.6cqw]" style={{ borderColor: colors.deepAccent }}>
            <div>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.65 * s}cqw`,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: colors.terracotta,
                  fontWeight: 700,
                }}
              >
                {data.slide3.subtitle}
              </span>
              <h2
                style={{
                  ...headingStyle,
                  fontSize: `${5.4 * s}cqw`,
                  color: colors.deepAccent,
                  marginTop: '0.4cqw',
                }}
              >
                {data.slide3.headline}
              </h2>
            </div>
            <span
              style={{
                fontFamily: scriptFont,
                fontSize: `${4.0 * s}cqw`,
                color: gold,
                lineHeight: 0.9,
              }}
            >
              Couture Finish
            </span>
          </div>

          <div className="w-full h-[36cqw] overflow-hidden border" style={{ borderColor: gold }}>
            <FramedPhoto
              placement={placement}
              fallbackPhotoId="ribbon_babys_breath"
              colors={colors}
            />
          </div>

          <div className="grid grid-cols-2 gap-[2.4cqw]">
            {addOns.map((addon) => (
              <div
                key={addon.id}
                className="p-[2.2cqw] border flex flex-col justify-between gap-[1cqw]"
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: colors.borderHairline,
                }}
              >
                <div className="flex items-baseline justify-between gap-[1cqw]">
                  <h3
                    style={{
                      fontFamily: headingFont,
                      fontSize: `${2.85 * s}cqw`,
                      fontWeight: 700,
                      color: colors.deepAccent,
                      lineHeight: 1.15,
                    }}
                  >
                    {addon.name}
                  </h3>
                  <span
                    className="tabular-nums shrink-0"
                    style={{
                      fontFamily: headingFont,
                      fontSize: `${2.8 * s}cqw`,
                      fontWeight: 700,
                      color: colors.terracotta,
                    }}
                  >
                    {addon.price}
                  </span>
                </div>
                {addon.detail && (
                  <p
                    style={{
                      fontFamily: bodyFont,
                      fontSize: `${1.85 * s}cqw`,
                      color: colors.inkPrimary,
                      lineHeight: 1.38,
                    }}
                  >
                    {addon.detail}
                  </p>
                )}
              </div>
            ))}
          </div>

          {data.slide3.specialNote && (
            <div
              className="px-[2.8cqw] py-[1.8cqw] flex items-center justify-between gap-[2cqw]"
              style={{ backgroundColor: colors.deepAccent, color: '#FAF6F0' }}
            >
              <span
                className="uppercase shrink-0"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.65 * s}cqw`,
                  letterSpacing: '0.18em',
                  color: '#F1C3AF',
                  fontWeight: 700,
                }}
              >
                50+ Rose Privilege
              </span>
              <p
                style={{
                  fontFamily: headingFont,
                  fontSize: `${2.35 * s}cqw`,
                  color: '#FAF6F0',
                  fontStyle: 'italic',
                  textAlign: 'right',
                }}
              >
                {data.slide3.specialNote}
              </p>
            </div>
          )}
        </div>
      );

    case 4:
      return (
        <div
          className="flex-1 w-full flex flex-col justify-between p-[4.4cqw]"
          style={{ backgroundColor: '#2A0B11', color: '#FAF6F0' }}
        >
          <div className="flex items-start justify-between gap-[3cqw] border-b pb-[2cqw]" style={{ borderColor: gold }}>
            <div>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.65 * s}cqw`,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: '#F1C3AF',
                }}
              >
                {data.slide4.subtitle}
              </span>
              <h2
                style={{
                  ...headingStyle,
                  fontSize: `${5.6 * s}cqw`,
                  color: '#FAF6F0',
                  marginTop: '0.5cqw',
                }}
              >
                {data.slide4.headline}
              </h2>
            </div>
            <div className="w-[22cqw] h-[15cqw] overflow-hidden border shrink-0" style={{ borderColor: gold }}>
              <FramedPhoto
                placement={placement}
                fallbackPhotoId="romantic_blush_urn"
                colors={colors}
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-evenly py-[1cqw]">
            {data.slide4.items.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 items-baseline gap-[2cqw] border-b py-[1.6cqw]"
                style={{ borderColor: 'rgba(250, 246, 240, 0.16)' }}
              >
                <span
                  className="col-span-2 tabular-nums"
                  style={{
                    fontFamily: headingFont,
                    fontSize: `${3.4 * s}cqw`,
                    color: gold,
                    fontWeight: 600,
                  }}
                >
                  0{idx + 1}
                </span>
                <p
                  className="col-span-10"
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${2.35 * s}cqw`,
                    fontWeight: bodyWeight,
                    color: '#FAF6F0',
                    lineHeight: 1.42,
                  }}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-[1.2cqw]">
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: `${1.75 * s}cqw`,
                color: '#F1C3AF',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              Preorders close January 31, 2027
            </span>
            <span
              style={{
                fontFamily: headingFont,
                fontSize: `${2.1 * s}cqw`,
                fontStyle: 'italic',
                color: gold,
              }}
            >
              Grace &amp; Vine Floral
            </span>
          </div>
        </div>
      );

    case 5:
      return (
        <div
          className="flex-1 w-full grid grid-cols-12 overflow-hidden"
          style={{ backgroundColor: colors.primarySurface }}
        >
          <div className="col-span-7 p-[4cqw] flex flex-col justify-between">
            <div>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.6 * s}cqw`,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: colors.terracotta,
                  fontWeight: 700,
                }}
              >
                {data.slide5.subtitle}
              </span>
              <h2
                style={{
                  ...headingStyle,
                  fontSize: `${5.2 * s}cqw`,
                  color: colors.deepAccent,
                  marginTop: '0.5cqw',
                }}
              >
                {data.slide5.headline}
              </h2>
            </div>

            <div className="flex flex-col gap-[2cqw] my-[1.5cqw]">
              {data.slide5.items.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-[1.8cqw] border-l-2 pl-[1.8cqw]"
                  style={{ borderColor: gold }}
                >
                  <span
                    className="tabular-nums shrink-0"
                    style={{
                      fontFamily: headingFont,
                      fontSize: `${3.1 * s}cqw`,
                      fontWeight: 700,
                      color: colors.deepAccent,
                      lineHeight: 1.0,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <p
                    style={{
                      fontFamily: bodyFont,
                      fontSize: `${2.1 * s}cqw`,
                      color: colors.inkPrimary,
                      lineHeight: 1.42,
                    }}
                  >
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-[1.4cqw]">
              <div
                className="p-[1.8cqw] border"
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: colors.deepAccent,
                }}
              >
                <span
                  className="block uppercase"
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${1.45 * s}cqw`,
                    letterSpacing: '0.18em',
                    color: colors.terracotta,
                    fontWeight: 700,
                  }}
                >
                  {data.slide5.orderFormLabel || 'Order Form Link'}
                </span>
                <span
                  className="block mt-[0.4cqw] break-all"
                  style={{
                    fontFamily: headingFont,
                    fontSize: `${2.15 * s}cqw`,
                    fontWeight: 700,
                    color: colors.deepAccent,
                  }}
                >
                  {data.orderFormUrl || 'Link available in bio / message to reserve'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-[1cqw] border-t pt-[1.2cqw]" style={{ borderColor: colors.borderHairline }}>
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${1.55 * s}cqw`,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: colors.inkMuted,
                  }}
                >
                  Accepted Payments
                </span>
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${1.85 * s}cqw`,
                    fontWeight: 700,
                    color: colors.deepAccent,
                  }}
                >
                  {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
                </span>
              </div>
            </div>
          </div>

          <div className="col-span-5 h-full relative overflow-hidden">
            <FramedPhoto
              placement={placement}
              fallbackPhotoId="still_life_glass_ribbon"
              colors={colors}
            />
          </div>
        </div>
      );

    case 6:
      return (
        <div
          className="flex-1 w-full relative flex flex-col justify-between p-[4.5cqw] overflow-hidden"
          style={{ backgroundColor: colors.deepAccent }}
        >
          <div className="grid grid-cols-12 gap-[3cqw] flex-1 min-h-0 items-center">
            <div className="col-span-7 flex flex-col justify-center gap-[2.4cqw]">
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.65 * s}cqw`,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: '#F1C3AF',
                  fontWeight: 600,
                }}
              >
                {data.slide6.preorderDates || 'JANUARY 3–31, 2027'}
              </span>
              <h2
                className="break-words"
                style={{
                  ...headingStyle,
                  fontSize: `${5.25 * s}cqw`,
                  lineHeight: 0.98,
                  color: '#FAF6F0',
                }}
              >
                {data.slide6.headline}
              </h2>
              <p
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${2.25 * s}cqw`,
                  color: 'rgba(250,246,240,0.86)',
                  lineHeight: 1.45,
                }}
              >
                {data.slide6.subheading}
              </p>

              <div className="grid grid-cols-2 gap-[2cqw] border-t pt-[2cqw]" style={{ borderColor: gold }}>
                <div>
                  <span className="block uppercase text-[#F1C3AF] font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.14em' }}>
                    {data.slide6.leftTitle}
                  </span>
                  {data.slide6.leftItems.map((l, i) => (
                    <span key={i} className="block mt-[0.5cqw] text-[#FAF6F0]" style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw` }}>
                      {l}
                    </span>
                  ))}
                </div>
                <div>
                  <span className="block uppercase text-[#F1C3AF] font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.14em' }}>
                    {data.slide6.rightTitle}
                  </span>
                  {data.slide6.rightItems.map((r, i) => (
                    <span key={i} className="block mt-[0.5cqw] text-[#FAF6F0]" style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw` }}>
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-5 h-full max-h-[82cqw] overflow-hidden border" style={{ borderColor: gold }}>
              <FramedPhoto
                placement={secondaryPlacement || placement}
                fallbackPhotoId="red_obsession_roses"
                colors={colors}
              />
            </div>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div
          className="flex-1 w-full p-[3.2cqw] flex flex-col overflow-hidden"
          style={{ backgroundColor: colors.deepAccent }}
        >
          <div
            className="flex-1 w-full p-[3.6cqw] border flex flex-col justify-between overflow-hidden"
            style={{
              backgroundColor: colors.primarySurface,
              borderColor: gold,
            }}
          >
            <div className="border-b pb-[1.5cqw] flex items-baseline justify-between gap-[2cqw]" style={{ borderColor: colors.deepAccent }}>
              <h2
                style={{
                  ...headingStyle,
                  fontSize: `${4.6 * s}cqw`,
                  color: colors.deepAccent,
                }}
              >
                {data.slide7.headline}
              </h2>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${1.55 * s}cqw`,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: colors.inkMuted,
                }}
              >
                Valentine’s 2027
              </span>
            </div>

            <div className="flex flex-col gap-[1.3cqw] py-[1cqw]">
              {data.slide7.introParagraphs.map((p, idx) => (
                <p
                  key={idx}
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${2.08 * s}cqw`,
                    color: colors.inkPrimary,
                    lineHeight: 1.44,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-12 gap-[2.8cqw] border-y py-[2cqw]" style={{ borderColor: colors.borderHairline }}>
              <div className="col-span-5 flex flex-col gap-[0.9cqw]">
                <h3
                  className="uppercase"
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${1.72 * s}cqw`,
                    letterSpacing: '0.16em',
                    color: colors.terracotta,
                    fontWeight: 700,
                  }}
                >
                  {data.slide7.keyDatesTitle}
                </h3>
                {data.slide7.keyDates.map((d, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: bodyFont,
                      fontSize: `${1.98 * s}cqw`,
                      color: colors.deepAccent,
                      fontWeight: 600,
                      lineHeight: 1.38,
                    }}
                  >
                    {d}
                  </p>
                ))}
              </div>
              <div className="col-span-7 flex flex-col gap-[0.9cqw] border-l pl-[2.4cqw]" style={{ borderColor: colors.borderHairline }}>
                <h3
                  className="uppercase"
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${1.72 * s}cqw`,
                    letterSpacing: '0.16em',
                    color: colors.terracotta,
                    fontWeight: 700,
                  }}
                >
                  {data.slide7.orderRequirementsTitle}
                </h3>
                {data.slide7.orderRequirements.map((r, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: bodyFont,
                      fontSize: `${1.98 * s}cqw`,
                      color: colors.inkPrimary,
                      lineHeight: 1.4,
                    }}
                  >
                    {r}
                  </p>
                ))}
              </div>
            </div>

            <p
              className="text-center pt-[1cqw]"
              style={{
                fontFamily: headingFont,
                fontSize: `${2.3 * s}cqw`,
                fontStyle: 'italic',
                color: colors.deepAccent,
              }}
            >
              {data.slide7.closingNote}
            </p>
          </div>
        </div>
      );
  }
}

/**
 * DESIGN 02 — THE BOTANICAL ART HOUSE
 * Large painterly botanical artwork (gouache, watercolor, engraving & collage plates)
 * treated as genuine gallery focal works with museum editorial typography.
 */
export function renderDesign02BotanicalArtHouse(props: ValentineSlideProps): React.ReactNode {
  const {
    slideId,
    data,
    colors,
    headingFont,
    bodyFont,
    scriptFont,
    headingStyle,
    contentScale,
    renderNumberBadge,
  } = props;
  const s = contentScale;
  const tiers = getTiers(data);
  const roseColors = getRoseColors(data);
  const addOns = getAddOns(data);

  switch (slideId) {
    case 1:
      return (
        <div
          className="flex-1 w-full flex flex-col justify-between p-[4.5cqw] relative overflow-hidden"
          style={{ backgroundColor: '#FBF7F0' }}
        >
          <div className="flex items-center justify-between border-b pb-[1.2cqw] z-10" style={{ borderColor: colors.deepAccent }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.inkMuted }}>
              {data.slide1.eyebrow}
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, color: colors.terracotta, fontWeight: 700 }}>
              PLATE NO. I
            </span>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 items-center gap-[2cqw] py-[1.5cqw] z-10">
            <div className="col-span-5 flex flex-col justify-center gap-[1.8cqw]">
              <span style={{ fontFamily: scriptFont, fontSize: `${4.6 * s}cqw`, color: colors.terracotta, lineHeight: 0.95 }}>
                {data.slide1.subHeadline}
              </span>
              <h1
                style={{
                  ...headingStyle,
                  fontSize: `${7.4 * s}cqw`,
                  lineHeight: 0.96,
                  color: colors.deepAccent,
                }}
              >
                {data.slide1.headline}
              </h1>
              <p style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.45 }}>
                {data.slide1.subheading}
              </p>
              <div className="pt-[1.2cqw] border-t" style={{ borderColor: colors.borderHairline }}>
                <span className="block font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw`, color: colors.deepAccent }}>
                  {data.slide1.preOrderStart}
                </span>
                <span className="block mt-[0.3cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.inkMuted }}>
                  {data.slide1.ctaText}
                </span>
              </div>
            </div>
            <div className="col-span-7 h-full min-h-0 flex items-center justify-center">
              <PainterlyPlate
                artworkId="art_crimson_bouquet_gouache"
                colors={colors}
                className="w-full h-full max-h-[76cqw] object-contain"
              />
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div
          className="flex-1 w-full grid grid-cols-12 gap-[2.2cqw] p-[4cqw] overflow-hidden"
          style={{ backgroundColor: '#FBF7F0' }}
        >
          <div
            className="col-span-5 flex flex-col justify-between p-[2.2cqw] border"
            style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}
          >
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.terracotta, fontWeight: 700 }}>
                PLATE II · FLORA STUDY
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${3.8 * s}cqw`, color: colors.deepAccent, marginTop: '0.6cqw' }}>
                {data.slide2.headline}
              </h2>
            </div>
            <div className="flex-1 min-h-0 py-[1.2cqw] flex items-center justify-center">
              <PainterlyPlate
                artworkId="art_blush_peony_bouquet"
                colors={colors}
                className="w-full h-full max-h-[48cqw] object-contain"
              />
            </div>
            <SwatchRow
              roseColors={roseColors}
              bodyFont={bodyFont}
              textColor={colors.inkPrimary}
              borderColor={colors.borderHairline}
              scale={s * 0.88}
              compact
            />
          </div>

          <div className="col-span-7 flex flex-col justify-between py-[0.8cqw]">
            <div className="flex items-baseline justify-between border-b pb-[0.8cqw]" style={{ borderColor: colors.deepAccent }}>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.inkMuted }}>
                {data.slide2.subtitle}
              </span>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, fontWeight: 700, color: colors.deepAccent }}>
                PRICE
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-evenly">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex items-center justify-between gap-[1.5cqw] border-b py-[0.9cqw]"
                  style={{ borderColor: colors.borderHairline }}
                >
                  <div className="min-w-0">
                    <span className="block font-semibold tabular-nums" style={{ fontFamily: headingFont, fontSize: `${2.8 * s}cqw`, color: colors.deepAccent }}>
                      {tier.stemCount}
                    </span>
                    <span className="block" style={{ fontFamily: bodyFont, fontSize: `${1.58 * s}cqw`, color: colors.inkMuted }}>
                      {tier.colorRule}
                    </span>
                  </div>
                  <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.65 * s} />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 3:
      return (
        <div
          className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden"
          style={{ backgroundColor: '#FBF7F0' }}
        >
          <div className="text-center border-b pb-[1.4cqw]" style={{ borderColor: colors.borderHairline }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.terracotta, fontWeight: 700 }}>
              PLATE III · PERSONALIZATION
            </span>
            <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: colors.deepAccent, marginTop: '0.4cqw' }}>
              {data.slide3.headline}
            </h2>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.4cqw] items-center py-[1.4cqw]">
            <div className="col-span-6 h-full min-h-0 flex items-center justify-center">
              <PainterlyPlate
                artworkId="art_crimson_rose_watercolor"
                colors={colors}
                className="w-full h-full max-h-[62cqw] object-contain"
              />
            </div>

            <div className="col-span-6 flex flex-col gap-[1.8cqw]">
              {addOns.map((addon) => (
                <div
                  key={addon.id}
                  className="p-[2.2cqw] border"
                  style={{ backgroundColor: colors.secondarySurface, borderColor: colors.metallicAccent }}
                >
                  <div className="flex items-baseline justify-between gap-[1cqw]">
                    <h3 style={{ fontFamily: headingFont, fontSize: `${2.85 * s}cqw`, fontWeight: 700, color: colors.deepAccent }}>
                      {addon.name}
                    </h3>
                    <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.8 * s}cqw`, color: colors.terracotta }}>
                      {addon.price}
                    </span>
                  </div>
                  {addon.detail && (
                    <p className="mt-[0.6cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              ))}

              {data.slide3.specialNote && (
                <div className="p-[2.2cqw] border-t-2" style={{ borderColor: colors.deepAccent, backgroundColor: '#F3EBE0' }}>
                  <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                    Atelier Note
                  </span>
                  <p className="mt-[0.5cqw]" style={{ fontFamily: headingFont, fontSize: `${2.35 * s}cqw`, color: colors.deepAccent, fontStyle: 'italic' }}>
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
        <div
          className="flex-1 w-full grid grid-cols-12 gap-[2.6cqw] p-[4.2cqw] overflow-hidden"
          style={{ backgroundColor: colors.secondarySurface }}
        >
          <div className="col-span-7 flex flex-col justify-between p-[2.6cqw] border" style={{ backgroundColor: '#FAF6F0', borderColor: colors.borderHairline }}>
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.terracotta, fontWeight: 700 }}>
                PLATE IV · {data.slide4.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent, marginTop: '0.4cqw' }}>
                {data.slide4.headline}
              </h2>
            </div>

            <div className="flex-1 flex flex-col justify-evenly my-[1cqw]">
              {data.slide4.items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-[1.5cqw] border-b py-[1.2cqw]" style={{ borderColor: colors.borderHairline }}>
                  {renderNumberBadge(idx, true)}
                  <p style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 h-full min-h-0 flex flex-col items-center justify-center">
            <PainterlyPlate
              artworkId="art_white_lily_editorial"
              colors={colors}
              className="w-full h-full max-h-[72cqw] object-contain"
            />
          </div>
        </div>
      );

    case 5:
      return (
        <div
          className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden"
          style={{ backgroundColor: '#FBF7F0' }}
        >
          <div className="flex items-end justify-between border-b pb-[1.3cqw]" style={{ borderColor: colors.deepAccent }}>
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.terracotta, fontWeight: 700 }}>
                PLATE V · HOW TO ORDER
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: colors.deepAccent }}>
                {data.slide5.headline}
              </h2>
            </div>
            <span style={{ fontFamily: headingFont, fontSize: `${2.0 * s}cqw`, fontStyle: 'italic', color: colors.inkMuted }}>
              {data.slide5.subtitle}
            </span>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-[2.4cqw] items-center py-[1.2cqw]">
            <div className="col-span-5 h-full min-h-0 flex items-center justify-center">
              <PainterlyPlate
                artworkId="art_tulip_branch_engraving"
                colors={colors}
                className="w-full h-full max-h-[60cqw] object-contain"
              />
            </div>

            <div className="col-span-7 flex flex-col gap-[1.8cqw]">
              {data.slide5.items.map((step, idx) => (
                <div key={idx} className="flex items-start gap-[1.5cqw] p-[1.6cqw] border" style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}>
                  {renderNumberBadge(idx, true)}
                  <p style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                    {step}
                  </p>
                </div>
              ))}

              <div className="p-[1.8cqw] border" style={{ backgroundColor: colors.deepAccent, borderColor: colors.metallicAccent, color: '#FAF6F0' }}>
                <span className="block uppercase text-[#F1C3AF] font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, letterSpacing: '0.16em' }}>
                  {data.slide5.orderFormLabel || 'Order Form Link'} · {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
                </span>
                <span className="block mt-[0.4cqw]" style={{ fontFamily: headingFont, fontSize: `${2.1 * s}cqw`, color: '#FAF6F0' }}>
                  {data.orderFormUrl || 'Submit via studio link in bio — invoice within 24h'}
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div
          className="flex-1 w-full flex flex-col items-center justify-between p-[4.5cqw] text-center overflow-hidden"
          style={{ backgroundColor: '#FBF7F0' }}
        >
          <span style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.terracotta, fontWeight: 700 }}>
            PLATE VI · {data.slide6.preorderDates}
          </span>

          <div className="flex-1 min-h-0 w-full flex items-center justify-center py-[1cqw]">
            <PainterlyPlate
              artworkId="art_sculptural_floral_collage"
              colors={colors}
              className="w-full h-full max-h-[54cqw] object-contain"
            />
          </div>

          <div className="max-w-[88%] flex flex-col items-center gap-[1.2cqw]">
            <h2 style={{ ...headingStyle, fontSize: `${5.1 * s}cqw`, lineHeight: 1.0, color: colors.deepAccent }}>
              {data.slide6.headline}
            </h2>
            <p style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
              {data.slide6.subheading}
            </p>
            <div className="flex items-center gap-[3cqw] pt-[1cqw] border-t" style={{ borderColor: colors.borderHairline }}>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.8 * s}cqw`, color: colors.deepAccent, fontWeight: 600 }}>
                {data.slide6.rightItems.join(' · ')}
              </span>
            </div>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div
          className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden"
          style={{ backgroundColor: '#FBF7F0' }}
        >
          <div className="flex items-center justify-between border-b pb-[1.3cqw]" style={{ borderColor: colors.deepAccent }}>
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.terracotta, fontWeight: 700 }}>
                PLATE VII · STUDIO NOTICE
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.4 * s}cqw`, color: colors.deepAccent }}>
                {data.slide7.headline}
              </h2>
            </div>
            <div className="w-[14cqw] h-[14cqw] shrink-0">
              <PainterlyPlate artworkId="art_white_lily_editorial" colors={colors} className="w-full h-full object-contain" />
            </div>
          </div>

          <div className="flex flex-col gap-[1.2cqw] py-[1cqw]">
            {data.slide7.introParagraphs.map((p, idx) => (
              <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2.4cqw] p-[2.4cqw] border" style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}>
            <div className="col-span-5 flex flex-col gap-[0.8cqw]">
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.68 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                {data.slide7.keyDatesTitle}
              </h3>
              {data.slide7.keyDates.map((d, i) => (
                <p key={i} style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, color: colors.deepAccent, fontWeight: 600, lineHeight: 1.38 }}>
                  {d}
                </p>
              ))}
            </div>
            <div className="col-span-7 flex flex-col gap-[0.8cqw] border-l pl-[2.2cqw]" style={{ borderColor: colors.borderHairline }}>
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.68 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                {data.slide7.orderRequirementsTitle}
              </h3>
              {data.slide7.orderRequirements.map((r, i) => (
                <p key={i} style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                  {r}
                </p>
              ))}
            </div>
          </div>

          <p className="text-center pt-[0.8cqw]" style={{ fontFamily: headingFont, fontSize: `${2.25 * s}cqw`, fontStyle: 'italic', color: colors.deepAccent }}>
            {data.slide7.closingNote}
          </p>
        </div>
      );
  }
}

/**
 * DESIGN 03 — THE CRIMSON EDITORIAL
 * Dramatic full-bleed crimson & burgundy rose photography, bold high-contrast typography,
 * rich nocturnal dark grounds balanced with warm ivory clarity.
 */
export function renderDesign03CrimsonEditorial(props: ValentineSlideProps): React.ReactNode {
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
        <div className="flex-1 w-full relative flex flex-col justify-end p-[4.8cqw] overflow-hidden" style={{ backgroundColor: '#1F050A' }}>
          <div className="absolute inset-0">
            <FramedPhoto placement={placement} fallbackPhotoId="red_obsession_roses" colors={colors} />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, rgba(25,5,9,0.22) 0%, rgba(25,5,9,0.52) 48%, rgba(20,4,7,${Math.min(
                  0.95,
                  scrimAlpha + 0.38
                )}) 90%)`,
              }}
            />
          </div>
          <div className="relative z-10 flex flex-col gap-[1.8cqw]">
            <div className="flex items-center justify-between border-b pb-[1.2cqw]" style={{ borderColor: 'rgba(241,195,175,0.4)' }}>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#F1C3AF', fontWeight: 700 }}>
                {data.slide1.eyebrow}
              </span>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: '#FAF6F0' }}>
                {data.slide1.preOrderStart}
              </span>
            </div>
            <h1 style={{ ...headingStyle, fontSize: `${10.4 * s}cqw`, lineHeight: 0.9, color: '#FAF6F0' }}>
              {data.slide1.headline}
            </h1>
            <div className="flex items-end justify-between gap-[3cqw]">
              <div>
                <span className="block uppercase" style={{ fontFamily: headingFont, fontSize: `${3.6 * s}cqw`, color: '#F1C3AF', letterSpacing: '0.06em' }}>
                  {data.slide1.subHeadline}
                </span>
                <p className="mt-[0.6cqw]" style={{ fontFamily: bodyFont, fontSize: `${2.15 * s}cqw`, color: 'rgba(250,246,240,0.9)', maxWidth: '58cqw', lineHeight: 1.4 }}>
                  {data.slide1.subheading}
                </p>
              </div>
              <span className="px-[2.4cqw] py-[1.1cqw] shrink-0 uppercase font-bold" style={{ backgroundColor: '#FAF6F0', color: '#3B0D14', fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, letterSpacing: '0.14em' }}>
                {data.slide1.ctaText}
              </span>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full relative flex flex-col justify-between p-[4cqw] overflow-hidden" style={{ backgroundColor: '#2B080E' }}>
          <div className="absolute inset-0 opacity-35">
            <FramedPhoto placement={placement} fallbackPhotoId="macro_rosebud_awakening" colors={colors} />
          </div>
          <div className="relative z-10 flex items-end justify-between border-b pb-[1.4cqw]" style={{ borderColor: 'rgba(241,195,175,0.4)' }}>
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#F1C3AF', fontWeight: 700 }}>
                {data.slide2.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: '#FAF6F0', marginTop: '0.3cqw' }}>
                {data.slide2.headline}
              </h2>
            </div>
            <span className="uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.14em', color: '#F1C3AF' }}>
              PREORDER TIERS
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-[1.35cqw] my-[1.2cqw] flex-1 content-center">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="p-[1.85cqw] border flex flex-col justify-between gap-[0.5cqw]"
                style={{
                  backgroundColor: 'rgba(26, 5, 9, 0.78)',
                  borderColor: 'rgba(241, 195, 175, 0.35)',
                }}
              >
                <div className="flex items-baseline justify-between gap-[1cqw]">
                  <span className="tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${3.05 * s}cqw`, color: '#FAF6F0' }}>
                    {tier.stemCount}
                  </span>
                  <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.75 * s} onDark />
                </div>
                <span style={{ fontFamily: bodyFont, fontSize: `${1.6 * s}cqw`, color: '#F1C3AF' }}>
                  {tier.colorRule}
                </span>
              </div>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between gap-[2cqw] pt-[1.2cqw] border-t" style={{ borderColor: 'rgba(241,195,175,0.35)' }}>
            <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor="#FAF6F0" borderColor="rgba(250,246,240,0.4)" scale={s * 0.94} compact />
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full grid grid-cols-12 overflow-hidden" style={{ backgroundColor: '#2B080E', color: '#FAF6F0' }}>
          <div className="col-span-6 p-[4cqw] flex flex-col justify-between">
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F1C3AF', fontWeight: 700 }}>
                {data.slide3.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.1 * s}cqw`, color: '#FAF6F0', marginTop: '0.6cqw', lineHeight: 0.98 }}>
                {data.slide3.headline}
              </h2>
            </div>

            <div className="flex flex-col gap-[1.8cqw]">
              {addOns.map((addon) => (
                <div key={addon.id} className="p-[2cqw] border" style={{ borderColor: 'rgba(241,195,175,0.4)', backgroundColor: 'rgba(250,246,240,0.06)' }}>
                  <div className="flex items-baseline justify-between gap-[1cqw]">
                    <span className="font-bold" style={{ fontFamily: headingFont, fontSize: `${2.75 * s}cqw`, color: '#FAF6F0' }}>
                      {addon.name}
                    </span>
                    <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.8 * s}cqw`, color: '#F1C3AF' }}>
                      {addon.price}
                    </span>
                  </div>
                  {addon.detail && (
                    <p className="mt-[0.5cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.8 * s}cqw`, color: 'rgba(250,246,240,0.82)', lineHeight: 1.38 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {data.slide3.specialNote && (
              <div className="p-[2cqw]" style={{ backgroundColor: '#FAF6F0', color: '#2B080E' }}>
                <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                  Complimentary Privilege
                </span>
                <p className="mt-[0.4cqw] font-semibold" style={{ fontFamily: headingFont, fontSize: `${2.3 * s}cqw`, lineHeight: 1.25 }}>
                  {data.slide3.specialNote}
                </p>
              </div>
            )}
          </div>

          <div className="col-span-6 h-full relative overflow-hidden">
            <FramedPhoto placement={placement} fallbackPhotoId="scattered_crimson_petals" colors={colors} />
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full relative flex items-center justify-center p-[4cqw] overflow-hidden" style={{ backgroundColor: '#2B080E' }}>
          <div className="absolute inset-0 opacity-45">
            <FramedPhoto placement={placement} fallbackPhotoId="roses_crimson_velvet" colors={colors} />
          </div>
          <div className="relative z-10 w-full p-[4cqw] border" style={{ backgroundColor: 'rgba(250, 246, 240, 0.96)', borderColor: colors.deepAccent }}>
            <div className="border-b pb-[1.5cqw] flex items-baseline justify-between" style={{ borderColor: colors.deepAccent }}>
              <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent }}>
                {data.slide4.headline}
              </h2>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.16em', textTransform: 'uppercase', color: colors.terracotta, fontWeight: 700 }}>
                {data.slide4.subtitle}
              </span>
            </div>
            <div className="flex flex-col divide-y mt-[1cqw]" style={{ borderColor: colors.borderHairline }}>
              {data.slide4.items.map((item, idx) => (
                <div key={idx} className="flex items-baseline gap-[2cqw] py-[1.45cqw]" style={{ borderColor: colors.borderHairline }}>
                  <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.9 * s}cqw`, color: colors.terracotta }}>
                    0{idx + 1}
                  </span>
                  <p style={{ fontFamily: bodyFont, fontSize: `${2.2 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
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
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw]" style={{ backgroundColor: '#2B080E', color: '#FAF6F0' }}>
          <div className="flex items-end justify-between border-b pb-[1.4cqw]" style={{ borderColor: 'rgba(241,195,175,0.4)' }}>
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F1C3AF', fontWeight: 700 }}>
                {data.slide5.subtitle}
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.2 * s}cqw`, color: '#FAF6F0' }}>
                {data.slide5.headline}
              </h2>
            </div>
            <div className="w-[18cqw] h-[11cqw] overflow-hidden border shrink-0" style={{ borderColor: '#F1C3AF' }}>
              <FramedPhoto placement={placement} fallbackPhotoId="couture_crimson_stone" colors={colors} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[1.5cqw] my-[1.5cqw] flex-1 content-center">
            {data.slide5.items.map((step, idx) => (
              <div key={idx} className="p-[2cqw] border flex items-center gap-[2cqw]" style={{ borderColor: 'rgba(241,195,175,0.35)', backgroundColor: 'rgba(255,255,255,0.04)' }}>
                <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${4.2 * s}cqw`, color: '#F1C3AF' }}>
                  0{idx + 1}
                </span>
                <p style={{ fontFamily: bodyFont, fontSize: `${2.18 * s}cqw`, color: '#FAF6F0', lineHeight: 1.4 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2cqw] items-stretch">
            <div className="col-span-7 p-[1.8cqw]" style={{ backgroundColor: '#FAF6F0', color: '#2B080E' }}>
              <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                {data.slide5.orderFormLabel || 'Order Form Link'}
              </span>
              <span className="block mt-[0.35cqw] font-bold break-all" style={{ fontFamily: headingFont, fontSize: `${2.15 * s}cqw` }}>
                {data.orderFormUrl || 'Provided in bio link · 24h invoice'}
              </span>
            </div>
            <div className="col-span-5 p-[1.8cqw] border flex flex-col justify-center" style={{ borderColor: '#F1C3AF' }}>
              <span className="block uppercase text-[#F1C3AF]" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.14em' }}>
                Accepted Payments
              </span>
              <span className="block mt-[0.35cqw] font-semibold" style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw`, color: '#FAF6F0' }}>
                {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
              </span>
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full relative flex flex-col items-center justify-center p-[5cqw] text-center overflow-hidden" style={{ backgroundColor: '#190407' }}>
          <div className="absolute inset-0">
            <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="grand_hundred_bouquet" colors={colors} />
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 45%, rgba(25,4,7,0.42) 0%, rgba(20,3,6,0.92) 85%)' }} />
          </div>
          <div className="relative z-10 flex flex-col items-center gap-[2cqw] max-w-[88%]">
            <span className="uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, letterSpacing: '0.28em', color: '#F1C3AF', fontWeight: 700 }}>
              {data.slide6.preorderDates}
            </span>
            <h2 style={{ ...headingStyle, fontSize: `${6.8 * s}cqw`, lineHeight: 0.96, color: '#FAF6F0' }}>
              {data.slide6.headline}
            </h2>
            <p style={{ fontFamily: bodyFont, fontSize: `${2.3 * s}cqw`, color: 'rgba(250,246,240,0.9)', lineHeight: 1.45 }}>
              {data.slide6.subheading}
            </p>
            <div className="w-[18cqw] h-[1px] my-[0.5cqw]" style={{ backgroundColor: '#F1C3AF' }} />
            <span style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw`, color: '#F1C3AF', letterSpacing: '0.1em' }}>
              {data.slide6.rightItems.join(' · ')}
            </span>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.4cqw]" style={{ backgroundColor: '#FAF6F0' }}>
          <div className="border-b-2 pb-[1.4cqw] flex items-baseline justify-between" style={{ borderColor: colors.deepAccent }}>
            <h2 style={{ ...headingStyle, fontSize: `${4.7 * s}cqw`, color: colors.deepAccent }}>
              {data.slide7.headline}
            </h2>
            <span className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.18em', color: colors.terracotta }}>
              CRIMSON EDITORIAL
            </span>
          </div>

          <div className="flex flex-col gap-[1.25cqw]">
            {data.slide7.introParagraphs.map((p, idx) => (
              <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.08 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[2.2cqw]">
            <div className="col-span-5 p-[2.2cqw]" style={{ backgroundColor: '#2B080E', color: '#FAF6F0' }}>
              <h3 className="uppercase font-bold mb-[0.9cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.16em', color: '#F1C3AF' }}>
                {data.slide7.keyDatesTitle}
              </h3>
              {data.slide7.keyDates.map((d, i) => (
                <p key={i} className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, lineHeight: 1.38 }}>
                  {d}
                </p>
              ))}
            </div>
            <div className="col-span-7 p-[2.2cqw] border" style={{ backgroundColor: colors.secondarySurface, borderColor: colors.deepAccent }}>
              <h3 className="uppercase font-bold mb-[0.9cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.16em', color: colors.terracotta }}>
                {data.slide7.orderRequirementsTitle}
              </h3>
              {data.slide7.orderRequirements.map((r, i) => (
                <p key={i} className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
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
 * DESIGN 04 — THE MODERN MINIMALIST
 * Quiet luxury: generous negative space, restrained inset floral photography,
 * crisp tabular typography, minimal ornament, and clean hierarchy.
 */
export function renderDesign04ModernMinimalist(props: ValentineSlideProps): React.ReactNode {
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
        <div className="flex-1 w-full flex flex-col justify-between px-[6cqw] py-[5cqw] overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
          <div className="flex items-center justify-between">
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.inkMuted }}>
              {data.slide1.eyebrow}
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.12em', color: colors.deepAccent, fontWeight: 600 }}>
              {data.slide1.preOrderStart}
            </span>
          </div>

          <div className="my-auto flex flex-col items-center text-center gap-[2.8cqw]">
            <div className="w-[46cqw] aspect-[4/5] overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={placement} fallbackPhotoId="light_pink_white_roses" colors={colors} />
            </div>
            <div className="flex flex-col items-center gap-[1cqw]">
              <span className="uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, letterSpacing: '0.28em', color: colors.terracotta, fontWeight: 600 }}>
                {data.slide1.subHeadline}
              </span>
              <h1 style={{ ...headingStyle, fontSize: `${6.2 * s}cqw`, color: colors.deepAccent, lineHeight: 0.98 }}>
                {data.slide1.headline}
              </h1>
              <p style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkMuted, maxWidth: '58cqw', lineHeight: 1.45 }}>
                {data.slide1.subheading}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center border-t pt-[1.5cqw]" style={{ borderColor: colors.borderHairline }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.22em', textTransform: 'uppercase', color: colors.deepAccent }}>
              {data.slide1.ctaText}
            </span>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[6cqw] py-[4.8cqw] overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
          <div className="flex items-end justify-between border-b pb-[1.8cqw]" style={{ borderColor: colors.deepAccent }}>
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.22em', textTransform: 'uppercase', color: colors.inkMuted }}>
                02 / STEM INDEX
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.6 * s}cqw`, color: colors.deepAccent, marginTop: '0.5cqw' }}>
                {data.slide2.headline}
              </h2>
            </div>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.terracotta, fontWeight: 600 }}>
              {data.slide2.subtitle}
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-evenly py-[1.4cqw]">
            {tiers.map((tier) => (
              <div key={tier.id} className="grid grid-cols-12 items-baseline border-b py-[1.15cqw]" style={{ borderColor: colors.borderHairline }}>
                <span className="col-span-4 tabular-nums font-semibold" style={{ fontFamily: headingFont, fontSize: `${2.9 * s}cqw`, color: colors.deepAccent }}>
                  {tier.stemCount}
                </span>
                <span className="col-span-6" style={{ fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, color: colors.inkMuted }}>
                  {tier.colorRule}
                </span>
                <div className="col-span-2 flex justify-end">
                  <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.6 * s} />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-[2cqw] pt-[1cqw]">
            <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor={colors.inkPrimary} borderColor={colors.borderHairline} scale={s * 0.92} compact />
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[6cqw] py-[5cqw] overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
          <div>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.inkMuted }}>
              03 / PERSONALISATION
            </span>
            <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: colors.deepAccent, marginTop: '0.6cqw' }}>
              {data.slide3.headline}
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-[4cqw] items-center my-auto">
            <div className="col-span-5 aspect-[4/5] overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={placement} fallbackPhotoId="ribbon_babys_breath" colors={colors} />
            </div>

            <div className="col-span-7 flex flex-col gap-[3cqw]">
              {addOns.map((addon) => (
                <div key={addon.id} className="border-b pb-[2cqw]" style={{ borderColor: colors.borderHairline }}>
                  <div className="flex items-baseline justify-between gap-[1.5cqw]">
                    <span style={{ fontFamily: headingFont, fontSize: `${3.0 * s}cqw`, color: colors.deepAccent, fontWeight: 600 }}>
                      {addon.name}
                    </span>
                    <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: bodyFont, fontSize: `${2.5 * s}cqw`, color: colors.terracotta }}>
                      {addon.price}
                    </span>
                  </div>
                  {addon.detail && (
                    <p className="mt-[0.7cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.85 * s}cqw`, color: colors.inkMuted, lineHeight: 1.42 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              ))}
              {data.slide3.specialNote && (
                <p className="pt-[0.5cqw]" style={{ fontFamily: headingFont, fontSize: `${2.45 * s}cqw`, color: colors.deepAccent, fontStyle: 'italic' }}>
                  — {data.slide3.specialNote}
                </p>
              )}
            </div>
          </div>

          <div className="border-t pt-[1.2cqw] flex justify-between" style={{ borderColor: colors.borderHairline }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: colors.inkMuted, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              Grace &amp; Vine Floral
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, color: colors.deepAccent }}>
              50+ Roses · Complimentary Ribbon
            </span>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[6cqw] py-[5cqw] overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
          <div className="flex items-baseline justify-between border-b pb-[1.6cqw]" style={{ borderColor: colors.deepAccent }}>
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.inkMuted }}>
                04 / RESERVATION STANDARDS
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: colors.deepAccent, marginTop: '0.5cqw' }}>
                {data.slide4.headline}
              </h2>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-evenly py-[2cqw]">
            {data.slide4.items.map((item, idx) => (
              <div key={idx} className="grid grid-cols-12 items-baseline border-b py-[1.6cqw]" style={{ borderColor: colors.borderHairline }}>
                <span className="col-span-2 tabular-nums" style={{ fontFamily: bodyFont, fontSize: `${1.8 * s}cqw`, letterSpacing: '0.18em', color: colors.terracotta, fontWeight: 700 }}>
                  0{idx + 1}
                </span>
                <p className="col-span-10" style={{ fontFamily: bodyFont, fontSize: `${2.25 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.45 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.inkMuted }}>
              Preorder window: January 3–31, 2027
            </span>
            <span style={{ fontFamily: headingFont, fontSize: `${2.0 * s}cqw`, color: colors.deepAccent, fontStyle: 'italic' }}>
              Limited allocation
            </span>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[6cqw] py-[5cqw] overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
          <div className="flex items-start justify-between gap-[3cqw]">
            <div>
              <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.inkMuted }}>
                05 / ORDER SEQUENCE
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, color: colors.deepAccent, marginTop: '0.5cqw' }}>
                {data.slide5.headline}
              </h2>
            </div>
            <div className="w-[16cqw] h-[16cqw] overflow-hidden border shrink-0" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={placement} fallbackPhotoId="still_life_glass_ribbon" colors={colors} />
            </div>
          </div>

          <div className="flex flex-col gap-[2.4cqw] my-auto">
            {data.slide5.items.map((step, idx) => (
              <div key={idx} className="grid grid-cols-12 items-start gap-[2cqw] border-l pl-[2.2cqw]" style={{ borderColor: colors.deepAccent }}>
                <span className="col-span-2 tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${3.0 * s}cqw`, color: colors.terracotta, lineHeight: 1 }}>
                  0{idx + 1}
                </span>
                <p className="col-span-10" style={{ fontFamily: bodyFont, fontSize: `${2.15 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.45 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t pt-[1.8cqw] grid grid-cols-12 gap-[2cqw] items-baseline" style={{ borderColor: colors.deepAccent }}>
            <div className="col-span-7">
              <span className="block uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, letterSpacing: '0.18em', color: colors.inkMuted }}>
                {data.slide5.orderFormLabel || 'Order Form Link'}
              </span>
              <span className="block mt-[0.3cqw] font-semibold" style={{ fontFamily: headingFont, fontSize: `${2.1 * s}cqw`, color: colors.deepAccent }}>
                {data.orderFormUrl || 'Provided via link in bio'}
              </span>
            </div>
            <div className="col-span-5 text-right">
              <span className="block uppercase" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, letterSpacing: '0.14em', color: colors.inkMuted }}>
                Payment Methods
              </span>
              <span className="block mt-[0.3cqw] font-medium" style={{ fontFamily: bodyFont, fontSize: `${1.75 * s}cqw`, color: colors.deepAccent }}>
                {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
              </span>
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full flex flex-col items-center justify-between px-[7cqw] py-[6cqw] text-center overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
          <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.28em', textTransform: 'uppercase', color: colors.inkMuted }}>
            {data.slide6.preorderDates}
          </span>

          <div className="flex flex-col items-center gap-[3cqw]">
            <div className="w-[34cqw] aspect-square overflow-hidden border" style={{ borderColor: colors.borderHairline }}>
              <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="couture_crimson_stone" colors={colors} />
            </div>
            <h2 style={{ ...headingStyle, fontSize: `${5.0 * s}cqw`, lineHeight: 1.05, color: colors.deepAccent }}>
              {data.slide6.headline}
            </h2>
            <p style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: colors.inkMuted, maxWidth: '62cqw', lineHeight: 1.45 }}>
              {data.slide6.subheading}
            </p>
          </div>

          <div className="w-full border-t pt-[1.6cqw] flex items-center justify-between" style={{ borderColor: colors.borderHairline }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.deepAccent }}>
              {data.slide6.leftItems[0]}
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, color: colors.inkMuted }}>
              {data.slide6.rightItems.join(' · ')}
            </span>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full flex flex-col justify-between px-[6cqw] py-[5cqw] overflow-hidden" style={{ backgroundColor: '#FAF7F2' }}>
          <div className="border-b pb-[1.5cqw]" style={{ borderColor: colors.deepAccent }}>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.5 * s}cqw`, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.inkMuted }}>
              07 / DISCLOSURE
            </span>
            <h2 style={{ ...headingStyle, fontSize: `${4.4 * s}cqw`, color: colors.deepAccent, marginTop: '0.4cqw' }}>
              {data.slide7.headline}
            </h2>
          </div>

          <div className="flex flex-col gap-[1.35cqw]">
            {data.slide7.introParagraphs.map((p, idx) => (
              <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.08 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.45 }}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-[3cqw] border-y py-[2cqw]" style={{ borderColor: colors.borderHairline }}>
            <div className="col-span-5 flex flex-col gap-[0.8cqw]">
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.18em', color: colors.terracotta }}>
                {data.slide7.keyDatesTitle}
              </h3>
              {data.slide7.keyDates.map((d, i) => (
                <p key={i} style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, color: colors.deepAccent, fontWeight: 600, lineHeight: 1.4 }}>
                  {d}
                </p>
              ))}
            </div>
            <div className="col-span-7 flex flex-col gap-[0.8cqw]">
              <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.18em', color: colors.terracotta }}>
                {data.slide7.orderRequirementsTitle}
              </h3>
              {data.slide7.orderRequirements.map((r, i) => (
                <p key={i} style={{ fontFamily: bodyFont, fontSize: `${1.95 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                  {r}
                </p>
              ))}
            </div>
          </div>

          <p style={{ fontFamily: headingFont, fontSize: `${2.25 * s}cqw`, fontStyle: 'italic', color: colors.deepAccent }}>
            {data.slide7.closingNote}
          </p>
        </div>
      );
  }
}

/**
 * DESIGN 05 — THE ROMANTIC GARDEN
 * Soft blush, dusty rose (#C88A8E), warm cream (#FDF8F0), arched garden-rose photography,
 * serene romance without clutter.
 */
export function renderDesign05RomanticGarden(props: ValentineSlideProps): React.ReactNode {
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
  const dustyRose = colors.mutedAccent;

  switch (slideId) {
    case 1:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.4cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="text-center flex flex-col items-center gap-[0.6cqw]">
            <span style={{ fontFamily: bodyFont, fontSize: `${1.55 * s}cqw`, letterSpacing: '0.22em', textTransform: 'uppercase', color: colors.metallicAccent, fontWeight: 700 }}>
              {data.slide1.eyebrow}
            </span>
            <h1 style={{ ...headingStyle, fontSize: `${5.6 * s}cqw`, color: colors.deepAccent, lineHeight: 1.0 }}>
              {data.slide1.headline}
            </h1>
            <span style={{ fontFamily: scriptFont, fontSize: `${4.6 * s}cqw`, color: dustyRose, lineHeight: 0.9 }}>
              {data.slide1.subHeadline}
            </span>
          </div>

          <div className="flex-1 min-h-0 my-[1.8cqw] mx-auto w-[78%] overflow-hidden border" style={{ borderRadius: '38cqw 38cqw 1cqw 1cqw', borderColor: dustyRose }}>
            <FramedPhoto placement={placement} fallbackPhotoId="romantic_blush_urn" colors={colors} />
          </div>

          <div className="text-center flex flex-col items-center gap-[0.7cqw]">
            <p style={{ fontFamily: bodyFont, fontSize: `${2.05 * s}cqw`, color: colors.inkPrimary, maxWidth: '72cqw', lineHeight: 1.4 }}>
              {data.slide1.subheading}
            </p>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.68 * s}cqw`, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.deepAccent, fontWeight: 700 }}>
              {data.slide1.preOrderStart} · {data.slide1.ctaText}
            </span>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] gap-[1.6cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="flex items-center justify-between gap-[2cqw] border-b pb-[1.4cqw]" style={{ borderColor: dustyRose }}>
            <div>
              <span style={{ fontFamily: scriptFont, fontSize: `${3.6 * s}cqw`, color: dustyRose, lineHeight: 0.9 }}>
                Garden Rose Edition
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.5 * s}cqw`, color: colors.deepAccent }}>
                {data.slide2.headline}
              </h2>
            </div>
            <div className="w-[15cqw] h-[18cqw] overflow-hidden border shrink-0" style={{ borderRadius: '10cqw 10cqw 0.5cqw 0.5cqw', borderColor: dustyRose }}>
              <FramedPhoto placement={placement} fallbackPhotoId="roses_blush_pink" colors={colors} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[1.3cqw] flex-1 content-center">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="p-[1.7cqw] border rounded-sm flex flex-col justify-between gap-[0.5cqw]"
                style={{ backgroundColor: '#F9EFE9', borderColor: colors.borderHairline }}
              >
                <div className="flex items-baseline justify-between gap-[1cqw]">
                  <span className="tabular-nums font-bold" style={{ fontFamily: headingFont, fontSize: `${2.9 * s}cqw`, color: colors.deepAccent }}>
                    {tier.stemCount}
                  </span>
                  <PriceSlot price={tier.price} colors={colors} fontFamily={headingFont} sizeCqw={2.6 * s} />
                </div>
                <span style={{ fontFamily: bodyFont, fontSize: `${1.58 * s}cqw`, color: colors.inkMuted }}>
                  {tier.colorRule}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-[1cqw] border-t" style={{ borderColor: colors.borderHairline }}>
            <SwatchRow roseColors={roseColors} bodyFont={bodyFont} textColor={colors.deepAccent} borderColor={dustyRose} scale={s * 0.92} compact />
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex-1 w-full grid grid-cols-12 gap-[2.8cqw] p-[4.2cqw] overflow-hidden" style={{ backgroundColor: '#F8EBE5' }}>
          <div className="col-span-5 h-full overflow-hidden border" style={{ borderRadius: '26cqw 26cqw 0.8cqw 0.8cqw', borderColor: dustyRose }}>
            <FramedPhoto placement={placement} fallbackPhotoId="ribbon_babys_breath" colors={colors} />
          </div>

          <div className="col-span-7 flex flex-col justify-between py-[1cqw]">
            <div>
              <span style={{ fontFamily: scriptFont, fontSize: `${3.8 * s}cqw`, color: colors.deepAccent, lineHeight: 0.9 }}>
                Sweet Finishing Touches
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.7 * s}cqw`, color: colors.deepAccent, marginTop: '0.4cqw' }}>
                {data.slide3.headline}
              </h2>
            </div>

            <div className="flex flex-col gap-[1.5cqw]">
              {addOns.map((addon) => (
                <div key={addon.id} className="p-[2cqw] border rounded-sm" style={{ backgroundColor: '#FDF8F0', borderColor: dustyRose }}>
                  <div className="flex items-baseline justify-between gap-[1cqw]">
                    <span className="font-bold" style={{ fontFamily: headingFont, fontSize: `${2.85 * s}cqw`, color: colors.deepAccent }}>
                      {addon.name}
                    </span>
                    <span className="tabular-nums font-bold shrink-0" style={{ fontFamily: headingFont, fontSize: `${2.8 * s}cqw`, color: colors.metallicAccent }}>
                      {addon.price}
                    </span>
                  </div>
                  {addon.detail && (
                    <p className="mt-[0.5cqw]" style={{ fontFamily: bodyFont, fontSize: `${1.82 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.38 }}>
                      {addon.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {data.slide3.specialNote && (
              <div className="p-[2cqw] border rounded-sm" style={{ backgroundColor: colors.deepAccent, borderColor: colors.metallicAccent, color: '#FDF8F0' }}>
                <span className="block uppercase text-[#F1C3AF] font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.45 * s}cqw`, letterSpacing: '0.16em' }}>
                  Valentine&apos;s Gift
                </span>
                <p className="mt-[0.4cqw]" style={{ fontFamily: headingFont, fontSize: `${2.35 * s}cqw`, fontStyle: 'italic' }}>
                  {data.slide3.specialNote}
                </p>
              </div>
            )}
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.5cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="text-center border-b pb-[1.5cqw]" style={{ borderColor: dustyRose }}>
            <span style={{ fontFamily: scriptFont, fontSize: `${3.6 * s}cqw`, color: dustyRose, lineHeight: 0.9 }}>
              Studio Care &amp; Notes
            </span>
            <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: colors.deepAccent }}>
              {data.slide4.headline}
            </h2>
          </div>

          <div className="flex-1 flex flex-col justify-evenly py-[1cqw]">
            {data.slide4.items.map((item, idx) => (
              <div key={idx} className="p-[1.65cqw] border rounded-sm flex items-center gap-[2cqw]" style={{ backgroundColor: '#FAF1EC', borderColor: colors.borderHairline }}>
                <span className="w-[4.2cqw] h-[4.2cqw] rounded-full flex items-center justify-center shrink-0 tabular-nums font-bold" style={{ backgroundColor: dustyRose, color: '#FDF8F0', fontFamily: headingFont, fontSize: `${2.1 * s}cqw` }}>
                  {idx + 1}
                </span>
                <p style={{ fontFamily: bodyFont, fontSize: `${2.15 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.2cqw] overflow-hidden" style={{ backgroundColor: '#FDF8F0' }}>
          <div className="h-[24cqw] w-full overflow-hidden border relative" style={{ borderColor: dustyRose }}>
            <FramedPhoto placement={placement} fallbackPhotoId="florist_hands_wrapping" colors={colors} />
            <div className="absolute inset-0 flex items-end p-[2.2cqw]" style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(72,21,30,0.82) 100%)' }}>
              <h2 style={{ ...headingStyle, fontSize: `${4.8 * s}cqw`, color: '#FDF8F0' }}>
                {data.slide5.headline}
              </h2>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-evenly py-[1.2cqw]">
            {data.slide5.items.map((step, idx) => (
              <div key={idx} className="flex items-start gap-[1.8cqw] border-b pb-[1.1cqw]" style={{ borderColor: colors.borderHairline }}>
                <span style={{ fontFamily: scriptFont, fontSize: `${3.5 * s}cqw`, color: dustyRose, lineHeight: 0.9 }}>
                  0{idx + 1}
                </span>
                <p style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.4 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="p-[1.8cqw] border rounded-sm flex items-center justify-between gap-[2cqw]" style={{ backgroundColor: '#F8EBE5', borderColor: dustyRose }}>
            <div>
              <span className="block uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.4 * s}cqw`, letterSpacing: '0.16em', color: colors.deepAccent }}>
                {data.slide5.orderFormLabel || 'Order Form Link'}
              </span>
              <span className="block mt-[0.3cqw] font-semibold" style={{ fontFamily: headingFont, fontSize: `${2.05 * s}cqw`, color: colors.deepAccent }}>
                {data.orderFormUrl || 'Reserve via studio link in bio'}
              </span>
            </div>
            <span className="shrink-0 font-semibold" style={{ fontFamily: bodyFont, fontSize: `${1.7 * s}cqw`, color: colors.inkMuted }}>
              {(data.slide5.paymentMethods || ['Zelle', 'Cash App', 'Venmo', 'Apple Pay']).join(' · ')}
            </span>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex-1 w-full flex flex-col justify-between p-[4.8cqw] text-center overflow-hidden" style={{ backgroundColor: '#48151E', color: '#FDF8F0' }}>
          <span style={{ fontFamily: scriptFont, fontSize: `${4.4 * s}cqw`, color: '#F1C3AF', lineHeight: 0.95 }}>
            With Love From Our Garden
          </span>

          <div className="w-[62%] h-[42cqw] mx-auto overflow-hidden border" style={{ borderRadius: '30cqw 30cqw 0.8cqw 0.8cqw', borderColor: '#F1C3AF' }}>
            <FramedPhoto placement={secondaryPlacement || placement} fallbackPhotoId="tulips_lilies" colors={colors} />
          </div>

          <div className="flex flex-col items-center gap-[1cqw]">
            <h2 style={{ ...headingStyle, fontSize: `${5.2 * s}cqw`, lineHeight: 1.0, color: '#FDF8F0' }}>
              {data.slide6.headline}
            </h2>
            <p style={{ fontFamily: bodyFont, fontSize: `${2.1 * s}cqw`, color: '#F1C3AF', lineHeight: 1.4 }}>
              {data.slide6.subheading}
            </p>
            <span style={{ fontFamily: bodyFont, fontSize: `${1.7 * s}cqw`, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(253,248,240,0.82)' }}>
              {data.slide6.preorderDates} · {data.slide6.rightItems.join(' · ')}
            </span>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="flex-1 w-full p-[3.2cqw] flex overflow-hidden" style={{ backgroundColor: '#F8EBE5' }}>
          <div className="flex-1 w-full p-[3.4cqw] border flex flex-col justify-between" style={{ backgroundColor: '#FDF8F0', borderColor: dustyRose }}>
            <div className="text-center border-b pb-[1.2cqw]" style={{ borderColor: dustyRose }}>
              <span style={{ fontFamily: scriptFont, fontSize: `${3.3 * s}cqw`, color: dustyRose, lineHeight: 0.9 }}>
                Grace &amp; Vine Floral
              </span>
              <h2 style={{ ...headingStyle, fontSize: `${4.3 * s}cqw`, color: colors.deepAccent }}>
                {data.slide7.headline}
              </h2>
            </div>

            <div className="flex flex-col gap-[1.15cqw]">
              {data.slide7.introParagraphs.map((p, idx) => (
                <p key={idx} style={{ fontFamily: bodyFont, fontSize: `${2.04 * s}cqw`, color: colors.inkPrimary, lineHeight: 1.42 }}>
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-12 gap-[2.2cqw] p-[2.2cqw] border rounded-sm" style={{ backgroundColor: '#FAF1EC', borderColor: colors.borderHairline }}>
              <div className="col-span-5 flex flex-col gap-[0.8cqw]">
                <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.15em', color: colors.deepAccent }}>
                  {data.slide7.keyDatesTitle}
                </h3>
                {data.slide7.keyDates.map((d, i) => (
                  <p key={i} style={{ fontFamily: bodyFont, fontSize: `${1.92 * s}cqw`, color: colors.deepAccent, fontWeight: 600, lineHeight: 1.38 }}>
                    {d}
                  </p>
                ))}
              </div>
              <div className="col-span-7 flex flex-col gap-[0.8cqw] border-l pl-[2cqw]" style={{ borderColor: dustyRose }}>
                <h3 className="uppercase font-bold" style={{ fontFamily: bodyFont, fontSize: `${1.65 * s}cqw`, letterSpacing: '0.15em', color: colors.deepAccent }}>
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
        </div>
      );
  }
}
