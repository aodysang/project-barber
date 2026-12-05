import Image from "next/image";
import Link from "next/link";
import { shop } from "@/data/shop";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 lg:scroll-mt-20 bg-white text-night py-16 md:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left: photo card (compact aspect ratio on mobile, tall 4/5 on desktop) */}
          <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full rounded-[22px] sm:rounded-[28px] overflow-hidden shadow-xl bg-neutral-900">
            <Image
              src="/project-barber/images/barber-veera.jpg"
              alt="ประสบการณ์มากกว่า 20 ปี"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
            {/* Gradient overlay for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

            {/* Overlaid text at bottom */}
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 z-10 text-white">
              <span className="inline-block font-mono text-[11px] sm:text-xs tracking-[0.18em] text-white/70 uppercase mb-1">
                About Veera Barber
              </span>
              <h3 className="text-xl sm:text-3xl font-bold leading-snug">
                ประสบการณ์{" "}
                <span className="text-[#FFC800]">มากกว่า 20 ปี</span>
              </h3>
              <p className="text-white/85 text-xs sm:text-sm mt-1.5 sm:mt-2 max-w-md leading-relaxed">
                สืบทอดศาสตร์และศิลป์แห่งการตัดผมชาย จากรุ่นสู่รุ่น มุ่งมั่นส่งมอบบริการที่ดีที่สุดให้คุณ
              </p>
              <div className="mt-3 sm:mt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#FFC800] hover:text-white underline underline-offset-4 font-medium transition-colors"
                >
                  อ่านเรื่องราวของเรา →
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Hours table, status, Why-Us list, booking button */}
          <div className="flex flex-col justify-center">
            {/* เวลาทำการ */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-night mb-3 sm:mb-4">
                เวลาทำการ
              </h3>
              <div className="divide-y divide-(--color-line) border-y border-(--color-line)">
                {shop.openHours.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2.5 sm:py-3 text-xs sm:text-sm gap-4"
                  >
                    <span className="text-neutral-700">{h.day}</span>
                    <span className="font-mono text-night font-semibold shrink-0">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* เปิดให้บริการอยู่ status */}
              <div className="flex items-center gap-2 mt-3 text-xs text-neutral-600 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>เปิดให้บริการอยู่</span>
              </div>
            </div>

            {/* ทำไมต้อง Veera Barber? */}
            <div className="mt-7 sm:mt-8">
              <h4 className="text-base sm:text-lg font-semibold text-night mb-3">
                ทำไมต้อง Veera Barber?
              </h4>
              <div className="divide-y divide-(--color-line) border-y border-(--color-line)">
                {shop.highlights.slice(0, 4).map((h, i) => (
                  <div
                    key={i}
                    className="py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-700 leading-relaxed"
                  >
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* จองคิว button */}
            <Link
              href="/book"
              className="btn-primary w-full rounded-full! mt-7 sm:mt-8 bg-[#07151A]! text-white! hover:bg-black! active:scale-[0.98] text-sm font-semibold py-3.5 sm:py-3 transition-all text-center flex items-center justify-center"
            >
              จองคิวตัดผม
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}