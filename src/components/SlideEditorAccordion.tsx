import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import { CarouselData } from '../types';

interface SlideEditorAccordionProps {
  carouselData: CarouselData;
  setCarouselData: React.Dispatch<React.SetStateAction<CarouselData>>;
  activeSlide: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  slideCount: number;
  onFocusSlide: (slideId: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
  onUpdateAllFooters: (nextHandle: string) => void;
}

export const SlideEditorAccordion: React.FC<SlideEditorAccordionProps> = ({
  carouselData,
  setCarouselData,
  activeSlide,
  slideCount,
  onFocusSlide,
  onUpdateAllFooters,
}) => {
  const [expandedSlides, setExpandedSlides] = useState<Record<number, boolean>>({
    [activeSlide]: true,
  });

  // Automatically expand whichever slide is clicked on the stage/strip
  useEffect(() => {
    setExpandedSlides((prev) => ({ ...prev, [activeSlide]: true }));
  }, [activeSlide]);

  const toggleSlide = (num: 1 | 2 | 3 | 4 | 5 | 6 | 7) => {
    const willOpen = !expandedSlides[num];
    setExpandedSlides((prev) => ({ ...prev, [num]: willOpen }));
    onFocusSlide(num);
  };

  const expandAll = () => {
    const next: Record<number, boolean> = {};
    for (let i = 1; i <= slideCount; i++) next[i] = true;
    setExpandedSlides(next);
  };

  const collapseAll = () => {
    setExpandedSlides({});
  };

  const getSlideMeta = (num: number): { title: string; status: string } => {
    switch (num) {
      case 1:
        return {
          title: 'Slide 1 — Cover',
          status: carouselData.slide1.headline ? 'Headline set' : 'Needs headline',
        };
      case 2: {
        const tiers = carouselData.slide2.roseTiers;
        if (tiers && tiers.length > 0) {
          const filled = tiers.filter((t) => t.price.trim().length > 0).length;
          return {
            title: 'Slide 2 — Rose Menu',
            status: filled === tiers.length ? `${filled}/${tiers.length} priced` : `${filled}/${tiers.length} prices entered`,
          };
        }
        return {
          title: 'Slide 2 — Studio Guide',
          status: `${carouselData.slide2.steps.length} steps`,
        };
      }
      case 3:
        return {
          title: 'Slide 3 — Personalization',
          status: carouselData.slide3.addOns?.length
            ? `${carouselData.slide3.addOns.length} add-ons`
            : '2 columns',
        };
      case 4:
        return {
          title: 'Slide 4 — Policies',
          status: `${carouselData.slide4.items.length} terms`,
        };
      case 5:
        return {
          title: 'Slide 5 — How to Order',
          status: carouselData.orderFormUrl.trim() ? 'URL active' : 'Link awaiting input',
        };
      case 6:
        return {
          title: 'Slide 6 — Final Call',
          status: carouselData.slide6.headline ? 'Ready' : 'Edit copy',
        };
      case 7:
        return {
          title: 'Slide 7 — Disclaimer',
          status: 'Important Information',
        };
      default:
        return { title: `Slide ${num}`, status: '' };
    }
  };

  const slideNumbers = Array.from(
    { length: slideCount },
    (_, i) => (i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7
  );

  return (
    <div className="flex flex-col gap-4 text-xs">
      {/* Compact Top Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9C2B6] pb-2.5">
        <div>
          <span className="font-serif font-semibold text-[#5D1F28] text-base block">
            Slide Content Accordion
          </span>
          <span className="text-[10px] text-[#6D4548]">
            Expand any slide to edit copy, pricing, or links while viewing live stage preview.
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={expandAll}
            className="flex items-center gap-1 px-2 py-1 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[10px] font-semibold text-[#5D1F28] hover:bg-[#F4EDE3] cursor-pointer"
          >
            <ChevronsUpDown className="w-3 h-3" />
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="flex items-center gap-1 px-2 py-1 rounded border border-[#D9C2B6] bg-white text-[10px] font-semibold text-[#6D4548] hover:text-[#5D1F28] cursor-pointer"
          >
            <ChevronsDownUp className="w-3 h-3" />
            Collapse All
          </button>
        </div>
      </div>

      {/* Quick Slide 1..7 Focus Strip */}
      <div className="flex items-center gap-1 flex-wrap">
        {slideNumbers.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => {
              onFocusSlide(num);
              setExpandedSlides((prev) => ({ ...prev, [num]: true }));
            }}
            className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer transition-all ${
              activeSlide === num
                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6] hover:border-[#C46D53]'
            }`}
          >
            S{num}
          </button>
        ))}
      </div>

      {/* Global Order Form URL & Handle */}
      <div className="p-3 rounded-md bg-[#FAF6F0] border border-[#B8965A] flex flex-col gap-2.5">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-semibold text-[#5D1F28]">
            Live Order Form URL (Slides 5 &amp; 6)
          </label>
          <input
            type="url"
            placeholder="https://your-order-form-link.com"
            className="p-2 bg-white border border-[#D9C2B6] rounded text-xs"
            value={carouselData.orderFormUrl ?? ''}
            onChange={(e) =>
              setCarouselData((prev) => ({ ...prev, orderFormUrl: e.target.value }))
            }
          />
          <span className="text-[10px] text-[#6D4548]">
            Remains blank until you supply your verified link.
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-semibold text-[#5D1F28]">
            Consistent Social Handle (All Slides)
          </label>
          <input
            type="text"
            className="p-2 bg-white border border-[#D9C2B6] rounded text-xs"
            value={carouselData.slide1.footer ?? ''}
            onChange={(e) => onUpdateAllFooters(e.target.value)}
          />
        </div>
      </div>

      {/* Collapsible Accordion Sections (Slides 1..7) */}
      <div className="flex flex-col gap-2">
        {slideNumbers.map((num) => {
          const isOpen = Boolean(expandedSlides[num]);
          const isFocused = activeSlide === num;
          const meta = getSlideMeta(num);

          return (
            <div
              key={num}
              className={`rounded-md border overflow-hidden transition-colors ${
                isFocused
                  ? 'border-[#5D1F28] bg-white'
                  : 'border-[#D9C2B6] bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSlide(num)}
                className={`w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors ${
                  isOpen ? 'bg-[#FAF6F0] border-b border-[#D9C2B6]' : 'hover:bg-[#FAF6F0]/60'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[#5D1F28] shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-[#6D4548] shrink-0" />
                  )}
                  <span className="font-semibold text-[#5D1F28] truncate">
                    {meta.title}
                  </span>
                </div>
                <span className="text-[10px] text-[#6D4548] shrink-0 font-medium">
                  {meta.status}
                </span>
              </button>

              {isOpen && (
                <div className="p-3 flex flex-col gap-2.5 bg-white">
                  {num === 1 && (
                    <>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded"
                        placeholder="Eyebrow"
                        value={carouselData.slide1.eyebrow ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide1: { ...p.slide1, eyebrow: e.target.value },
                          }))
                        }
                      />
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                        placeholder="Headline"
                        value={carouselData.slide1.headline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide1: { ...p.slide1, headline: e.target.value },
                          }))
                        }
                      />
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded"
                        placeholder="Sub-headline"
                        value={carouselData.slide1.subHeadline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide1: { ...p.slide1, subHeadline: e.target.value },
                          }))
                        }
                      />
                      <textarea
                        rows={2}
                        className="p-1.5 border border-[#D9C2B6] rounded"
                        placeholder="Supporting sentence"
                        value={carouselData.slide1.subheading ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide1: { ...p.slide1, subheading: e.target.value },
                          }))
                        }
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          className="p-1.5 border border-[#D9C2B6] rounded"
                          placeholder="Preorder Dates"
                          value={carouselData.slide1.preOrderStart ?? ''}
                          onChange={(e) =>
                            setCarouselData((p) => ({
                              ...p,
                              slide1: { ...p.slide1, preOrderStart: e.target.value },
                            }))
                          }
                        />
                        <input
                          className="p-1.5 border border-[#D9C2B6] rounded"
                          placeholder="Preorder Closing"
                          value={carouselData.slide1.preOrderEnd ?? ''}
                          onChange={(e) =>
                            setCarouselData((p) => ({
                              ...p,
                              slide1: { ...p.slide1, preOrderEnd: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded"
                        placeholder="Call to action text"
                        value={carouselData.slide1.ctaText ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide1: { ...p.slide1, ctaText: e.target.value },
                          }))
                        }
                      />
                    </>
                  )}

                  {num === 2 && (
                    <>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                        value={carouselData.slide2.headline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide2: { ...p.slide2, headline: e.target.value },
                          }))
                        }
                      />
                      {carouselData.slide2.roseTiers &&
                      carouselData.slide2.roseTiers.length > 0 ? (
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] text-[#6D4548]">
                              Edit 25–100 rose pricing displayed on Slide 2:
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const defaults = ['$95', '$185', '$275', '$365'];
                                const allFilled = carouselData.slide2.roseTiers!.every((t) => t.price.trim().length > 0);
                                const nextTiers = carouselData.slide2.roseTiers!.map((tier, idx) => ({
                                  ...tier,
                                  price: allFilled ? '' : defaults[idx] || '$95',
                                }));
                                setCarouselData((p) => ({
                                  ...p,
                                  slide2: { ...p.slide2, roseTiers: nextTiers },
                                }));
                              }}
                              className="text-[10px] font-semibold text-[#C46D53] hover:underline cursor-pointer shrink-0"
                            >
                              {carouselData.slide2.roseTiers.every((t) => t.price.trim().length > 0)
                                ? 'Clear Prices'
                                : 'Fill Suggested'}
                            </button>
                          </div>
                          <div className="flex flex-col gap-2">
                            {carouselData.slide2.roseTiers.map((tier, idx) => (
                              <div
                                key={tier.id}
                                className="p-2 bg-[#FAF6F0] border border-[#D9C2B6] rounded flex flex-col gap-1.5"
                              >
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="text"
                                    placeholder="Arrangement (e.g. 25 Roses)"
                                    className="flex-1 px-2 py-1 text-[11px] font-semibold text-[#5D1F28] bg-white border border-[#D9C2B6] rounded"
                                    value={tier.stemCount ?? ''}
                                    onChange={(e) => {
                                      const nextTiers = [...carouselData.slide2.roseTiers!];
                                      nextTiers[idx] = { ...tier, stemCount: e.target.value };
                                      setCarouselData((p) => ({
                                        ...p,
                                        slide2: { ...p.slide2, roseTiers: nextTiers },
                                      }));
                                    }}
                                  />
                                  <input
                                    type="text"
                                    placeholder="Price"
                                    className="w-20 px-2 py-1 text-[11px] font-bold text-[#5D1F28] bg-white border border-[#D9C2B6] rounded text-right"
                                    value={tier.price ?? ''}
                                    onChange={(e) => {
                                      const nextTiers = [...carouselData.slide2.roseTiers!];
                                      nextTiers[idx] = { ...tier, price: e.target.value };
                                      setCarouselData((p) => ({
                                        ...p,
                                        slide2: { ...p.slide2, roseTiers: nextTiers },
                                      }));
                                    }}
                                  />
                                </div>
                                <input
                                  type="text"
                                  placeholder="Color or ribbon rule note"
                                  className="w-full px-2 py-0.5 text-[10px] text-[#6D4548] bg-white border border-[#D9C2B6] rounded"
                                  value={tier.colorRule ?? ''}
                                  onChange={(e) => {
                                    const nextTiers = [...carouselData.slide2.roseTiers!];
                                    nextTiers[idx] = { ...tier, colorRule: e.target.value };
                                    setCarouselData((p) => ({
                                      ...p,
                                      slide2: { ...p.slide2, roseTiers: nextTiers },
                                    }));
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                          <input
                            className="p-1.5 border border-[#D9C2B6] rounded text-[11px]"
                            placeholder="Colour selection note"
                            value={carouselData.slide2.colorNote || ''}
                            onChange={(e) =>
                              setCarouselData((p) => ({
                                ...p,
                                slide2: { ...p.slide2, colorNote: e.target.value },
                              }))
                            }
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          {carouselData.slide2.steps.map((step, idx) => (
                            <input
                              key={step.id}
                              className="p-1.5 border border-[#D9C2B6] rounded"
                              value={step.text ?? ''}
                              onChange={(e) => {
                                const nextSteps = [...carouselData.slide2.steps];
                                nextSteps[idx] = { ...step, text: e.target.value };
                                setCarouselData((p) => ({
                                  ...p,
                                  slide2: { ...p.slide2, steps: nextSteps },
                                }));
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {num === 3 && (
                    <>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                        value={carouselData.slide3.headline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide3: { ...p.slide3, headline: e.target.value },
                          }))
                        }
                      />
                      {carouselData.slide3.addOns && carouselData.slide3.addOns.length > 0 ? (
                        <>
                          {carouselData.slide3.addOns.map((addon, idx) => (
                            <div key={addon.id} className="grid grid-cols-3 gap-1.5">
                              <input
                                className="col-span-2 p-1.5 border border-[#D9C2B6] rounded"
                                value={addon.name ?? ''}
                                onChange={(e) => {
                                  const next = [...(carouselData.slide3.addOns || [])];
                                  next[idx] = { ...addon, name: e.target.value };
                                  setCarouselData((p) => ({
                                    ...p,
                                    slide3: { ...p.slide3, addOns: next },
                                  }));
                                }}
                              />
                              <input
                                className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                                value={addon.price ?? ''}
                                onChange={(e) => {
                                  const next = [...(carouselData.slide3.addOns || [])];
                                  next[idx] = { ...addon, price: e.target.value };
                                  setCarouselData((p) => ({
                                    ...p,
                                    slide3: { ...p.slide3, addOns: next },
                                  }));
                                }}
                              />
                            </div>
                          ))}
                          <textarea
                            rows={2}
                            className="p-1.5 border border-[#D9C2B6] rounded"
                            placeholder="Valentine's Special note"
                            value={carouselData.slide3.specialNote || ''}
                            onChange={(e) =>
                              setCarouselData((p) => ({
                                ...p,
                                slide3: { ...p.slide3, specialNote: e.target.value },
                              }))
                            }
                          />
                        </>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col gap-1">
                            <input
                              className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                              value={carouselData.slide3.leftTitle}
                              onChange={(e) =>
                                setCarouselData((p) => ({
                                  ...p,
                                  slide3: { ...p.slide3, leftTitle: e.target.value },
                                }))
                              }
                            />
                            {carouselData.slide3.leftItems.map((it, idx) => (
                              <input
                                key={idx}
                                className="p-1 border border-[#D9C2B6] rounded text-[11px]"
                                value={it}
                                onChange={(e) => {
                                  const next = [...carouselData.slide3.leftItems];
                                  next[idx] = e.target.value;
                                  setCarouselData((p) => ({
                                    ...p,
                                    slide3: { ...p.slide3, leftItems: next },
                                  }));
                                }}
                              />
                            ))}
                          </div>
                          <div className="flex flex-col gap-1">
                            <input
                              className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                              value={carouselData.slide3.rightTitle}
                              onChange={(e) =>
                                setCarouselData((p) => ({
                                  ...p,
                                  slide3: { ...p.slide3, rightTitle: e.target.value },
                                }))
                              }
                            />
                            {carouselData.slide3.rightItems.map((it, idx) => (
                              <input
                                key={idx}
                                className="p-1 border border-[#D9C2B6] rounded text-[11px]"
                                value={it}
                                onChange={(e) => {
                                  const next = [...carouselData.slide3.rightItems];
                                  next[idx] = e.target.value;
                                  setCarouselData((p) => ({
                                    ...p,
                                    slide3: { ...p.slide3, rightItems: next },
                                  }));
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {num === 4 && (
                    <>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                        value={carouselData.slide4.headline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide4: { ...p.slide4, headline: e.target.value },
                          }))
                        }
                      />
                      {carouselData.slide4.items.map((policy, idx) => (
                        <input
                          key={idx}
                          className="p-1.5 border border-[#D9C2B6] rounded"
                          value={policy ?? ''}
                          onChange={(e) => {
                            const next = [...carouselData.slide4.items];
                            next[idx] = e.target.value;
                            setCarouselData((p) => ({
                              ...p,
                              slide4: { ...p.slide4, items: next },
                            }));
                          }}
                        />
                      ))}
                    </>
                  )}

                  {num === 5 && (
                    <>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                        value={carouselData.slide5.headline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide5: { ...p.slide5, headline: e.target.value },
                          }))
                        }
                      />
                      {carouselData.slide5.items.map((step, idx) => (
                        <input
                          key={idx}
                          className="p-1.5 border border-[#D9C2B6] rounded"
                          value={step ?? ''}
                          onChange={(e) => {
                            const next = [...carouselData.slide5.items];
                            next[idx] = e.target.value;
                            setCarouselData((p) => ({
                              ...p,
                              slide5: { ...p.slide5, items: next },
                            }));
                          }}
                        />
                      ))}
                      {carouselData.slide5.paymentMethods && (
                        <input
                          className="p-1.5 border border-[#D9C2B6] rounded text-[11px]"
                          placeholder="Payment methods (comma separated)"
                          value={(carouselData.slide5.paymentMethods ?? []).join(', ')}
                          onChange={(e) =>
                            setCarouselData((p) => ({
                              ...p,
                              slide5: {
                                ...p.slide5,
                                paymentMethods: e.target.value
                                  .split(',')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              },
                            }))
                          }
                        />
                      )}
                    </>
                  )}

                  {num === 6 && (
                    <>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                        value={carouselData.slide6.headline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide6: { ...p.slide6, headline: e.target.value },
                          }))
                        }
                      />
                      <textarea
                        rows={2}
                        className="p-1.5 border border-[#D9C2B6] rounded"
                        value={carouselData.slide6.subheading || ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide6: { ...p.slide6, subheading: e.target.value },
                          }))
                        }
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          className="p-1.5 border border-[#D9C2B6] rounded"
                          placeholder="Preorder Dates"
                          value={carouselData.slide6.preorderDates || ''}
                          onChange={(e) =>
                            setCarouselData((p) => ({
                              ...p,
                              slide6: { ...p.slide6, preorderDates: e.target.value },
                            }))
                          }
                        />
                        <input
                          className="p-1.5 border border-[#D9C2B6] rounded"
                          placeholder="CTA Label"
                          value={carouselData.slide6.ctaLabel || ''}
                          onChange={(e) =>
                            setCarouselData((p) => ({
                              ...p,
                              slide6: { ...p.slide6, ctaLabel: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </>
                  )}

                  {num === 7 && (
                    <>
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
                        value={carouselData.slide7.headline ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide7: { ...p.slide7, headline: e.target.value },
                          }))
                        }
                      />
                      {carouselData.slide7.introParagraphs.map((para, idx) => (
                        <textarea
                          key={idx}
                          rows={2}
                          className="p-1.5 border border-[#D9C2B6] rounded"
                          value={para ?? ''}
                          onChange={(e) => {
                            const next = [...carouselData.slide7.introParagraphs];
                            next[idx] = e.target.value;
                            setCarouselData((p) => ({
                              ...p,
                              slide7: { ...p.slide7, introParagraphs: next },
                            }));
                          }}
                        />
                      ))}
                      <input
                        className="p-1.5 border border-[#D9C2B6] rounded"
                        value={carouselData.slide7.closingNote ?? ''}
                        onChange={(e) =>
                          setCarouselData((p) => ({
                            ...p,
                            slide7: { ...p.slide7, closingNote: e.target.value },
                          }))
                        }
                      />
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
