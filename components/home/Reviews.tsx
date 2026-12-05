import { reviews } from "@/data/reviews";

const washes = ["#FFF8E1", "#EAF2FF", "#FFEDF3"];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-16 lg:scroll-mt-20 bg-white text-night py-16 md:py-28 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Heading & subtitle */}
        <div className="text-left md:text-center max-w-2xl md:mx-auto mb-8 md:mb-14">
          <p className="eyebrow font-mono text-xs sm:text-sm text-neutral-400 mb-1.5">
            Verified Customer Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.15] text-night">
            เสียงจากลูกค้า
          </h2>
          <p className="md:hidden text-xs text-neutral-500 mt-1.5">
            ปัดซ้าย-ขวาเพื่ออ่านรีวิวจากลูกค้าจริง →
          </p>
        </div>

        {/* Mobile: horizontal snap-scroll cards | Desktop: 3 columns grid */}
        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar">
          {reviews.map((r, index) => (
            <div
              key={index}
              className="w-[85%] max-w-[340px] sm:w-[65%] md:w-auto md:max-w-none shrink-0 md:shrink snap-center md:snap-align-none rounded-[20px] p-5 sm:p-6 border border-(--color-line) flex flex-col justify-between transition-colors duration-200"
              style={{ backgroundColor: washes[index % washes.length] }}
            >
              <div>
                {/* Top row: service mono chip & muted date */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="font-mono text-[11px] sm:text-xs px-3 py-1 rounded-full bg-black/5 text-neutral-700 font-medium truncate">
                    {r.service}
                  </span>
                  <span className="text-[11px] sm:text-xs text-neutral-400 font-mono shrink-0">
                    {r.date}
                  </span>
                </div>

                {/* Inline SVG stars (amber) */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(r.rating || 5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-[#F08A2B] text-[#F08A2B] shrink-0"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-800">
                  &ldquo;{r.comment}&rdquo;
                </p>
              </div>

              {/* Bottom: customer name & barber name */}
              <div className="flex items-center justify-between text-xs pt-3.5 border-t border-black/5 mt-5">
                <span className="font-semibold text-night">{r.customerName}</span>
                <span className="text-neutral-500">{r.barberName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}