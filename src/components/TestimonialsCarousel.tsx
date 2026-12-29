import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

export interface TestimonialItem {
  id: string;
  sector: string;
  quote: string;
  initials: string;
  authorName: string;
  authorRole: string;
  accentTop: 'cyan' | 'navy';
}

interface TestimonialsCarouselProps {
  testimonials: TestimonialItem[];
}

export default function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.85, 300);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      <div className="mb-[2rem] flex items-end justify-between gap-4 min-[769px]:mb-[2.5rem]">
        <div>
          <span className="mb-[0.5rem] block text-[0.85rem] font-bold uppercase tracking-[1.5px] text-[#009FE3]">
            VERIFIED CLIENT FEEDBACK
          </span>
          <h2 className="text-[1.75rem] font-bold leading-[1.2] text-[#003B6D] min-[769px]:text-[2.2rem]">
            Trusted By Industrial Leaders Worldwide
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-[0.5rem]">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            aria-label="Previous testimonials"
            className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#003B6D] transition-colors hover:border-[#009FE3] hover:bg-[#009FE3] hover:text-white"
          >
            <ArrowLeft size={18} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            aria-label="Next testimonials"
            className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#003B6D] transition-colors hover:border-[#009FE3] hover:bg-[#009FE3] hover:text-white"
          >
            <ArrowRight size={18} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex flex-nowrap gap-[1.5rem] overflow-x-auto snap-x snap-mandatory pb-[6px] scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((item) => (
          <article
            key={item.id}
            className={`flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-[2px] border border-[#e2e8f0] border-t-4 bg-white p-[1.75rem] shadow-[0_4px_20px_rgba(0,43,73,0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-[4px] hover:shadow-[0_12px_28px_rgba(0,43,73,0.1)] min-[769px]:w-[calc((100%-3rem)/3)] ${
              item.accentTop === 'cyan' ? 'border-t-[#009FE3]' : 'border-t-[#003B6D]'
            }`}
          >
            <div>
              <div className="mb-[1rem] flex items-center justify-between gap-2">
                <Quote size={24} strokeWidth={1.8} className="text-[#009FE3]" aria-hidden="true" />
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.8px] text-[#94A3B8]">
                  {item.sector}
                </span>
              </div>
              <p className="mb-[1.5rem] text-[0.92rem] leading-[1.65] text-[#334155]">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-[0.85rem] border-t border-[#e2e8f0] pt-[1rem]">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[2px] bg-[#003B6D] text-[0.82rem] font-bold text-white">
                {item.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[0.92rem] font-bold text-[#003B6D]">{item.authorName}</p>
                <p className="text-[0.78rem] leading-[1.35] text-[#64748b]">{item.authorRole}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
