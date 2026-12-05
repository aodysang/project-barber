import Link from "next/link";
import { shop } from "@/data/shop";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="relative bg-[#140F0C] text-[#F7F1E8] border-t border-[#E6C9A2]/20 overflow-hidden">
      {/* Subtle Top Champagne Gold Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-transparent via-[#E6C9A2]/50 to-transparent"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-10 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-[#EFE3D3] p-1.5 flex items-center justify-center shadow-md">
                <img
                  src="/project-barber/hairstyles/logo.png"
                  alt="Veera Barber Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-[0.18em] text-[#F7F1E8] uppercase leading-none">
                  VEERA BARBER
                </span>
                <span className="block mt-1 text-[11px] tracking-[0.16em] text-[#E6C9A2] font-medium">
                  {shop.shortAddress}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#EFE3D3]/70 leading-relaxed max-w-sm">
              {shop.description}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={shop.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Veera Barber"
                className="w-9 h-9 rounded-full border border-[#E6C9A2]/25 bg-[#241D18] hover:border-[#E6C9A2] hover:bg-[#EFE3D3] text-[#E6C9A2] hover:text-[#1A1512] flex items-center justify-center transition-all text-xs font-bold"
              >
                f
              </a>
              <a
                href={shop.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Veera Barber"
                className="w-9 h-9 rounded-full border border-[#E6C9A2]/25 bg-[#241D18] hover:border-[#E6C9A2] hover:bg-[#EFE3D3] text-[#E6C9A2] hover:text-[#1A1512] flex items-center justify-center transition-all"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={shop.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LINE Veera Barber"
                className="px-3 h-9 rounded-full border border-[#E6C9A2]/25 bg-[#241D18] hover:border-[#E6C9A2] hover:bg-[#EFE3D3] text-[#E6C9A2] hover:text-[#1A1512] flex items-center justify-center transition-all text-[10px] font-mono font-bold tracking-wider"
              >
                LINE
              </a>
            </div>
          </div>

          {/* Column 2 & 3: Services & Navigation (2 Columns on Mobile & Desktop) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 pt-6 border-t border-[#E6C9A2]/10 lg:pt-0 lg:border-t-0">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E6C9A2] font-semibold">
                SERVICES
              </p>
              <h4 className="mt-1 text-sm sm:text-base font-semibold text-[#F7F1E8] mb-3.5">
                บริการ
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#EFE3D3]/75">
                {services.slice(0, 5).map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/book?service=${s.id}`}
                      className="hover:text-[#E6C9A2] transition-colors"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E6C9A2] font-semibold">
                NAVIGATION
              </p>
              <h4 className="mt-1 text-sm sm:text-base font-semibold text-[#F7F1E8] mb-3.5">
                ลิงก์ด่วน
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#EFE3D3]/75">
                <li>
                  <Link href="/" className="hover:text-[#E6C9A2] transition-colors">
                    หน้าแรก
                  </Link>
                </li>
                <li>
                  <Link href="/book" className="hover:text-[#E6C9A2] transition-colors">
                    จองคิวออนไลน์
                  </Link>
                </li>
                <li>
                  <Link href="/#barbers" className="hover:text-[#E6C9A2] transition-colors">
                    ทีมช่างของเรา
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-[#E6C9A2] transition-colors">
                    เกี่ยวกับเรา
                  </Link>
                </li>
                <li>
                  <Link
                    href="/try"
                    className="inline-flex items-center gap-1 text-[#E6C9A2] font-semibold hover:underline"
                  >
                    <span>AI ลองทรง</span>
                    <span>✦</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Visit Us & Contact Card */}
          <div className="lg:col-span-4">
            <div className="p-5 rounded-2xl bg-[#1E1713] border border-[#E6C9A2]/15 space-y-3.5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E6C9A2] font-semibold">
                  VISIT US
                </p>
                <h4 className="mt-1 text-sm sm:text-base font-semibold text-[#F7F1E8]">
                  ติดต่อ &amp; เวลาทำการ
                </h4>
              </div>

              <p className="text-xs text-[#EFE3D3]/75 leading-relaxed">
                {shop.address}
              </p>

              <a
                href={`tel:${shop.phone.replace(/-/g, "")}`}
                className="inline-flex items-center gap-2 font-mono text-base sm:text-lg font-bold text-[#F7F1E8] hover:text-[#E6C9A2] transition-colors"
              >
                <svg
                  className="w-4 h-4 text-[#E6C9A2] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>{shop.phone}</span>
              </a>

              <div className="pt-2.5 border-t border-[#E6C9A2]/10 space-y-1 text-xs">
                {shop.openHours.map((oh, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <span className="text-[#EFE3D3]/70">{oh.day}</span>
                    <span className="font-mono text-[#E6C9A2] font-semibold">
                      {oh.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-[#E6C9A2]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#EFE3D3]/50">
          <p>© {new Date().getFullYear()} Veera Barber. สงวนลิขสิทธิ์ทุกประการ</p>
          <p className="font-mono text-[#E6C9A2]/70">แจ้งวัฒนะ 28 · นนทบุรี</p>
        </div>
      </div>
    </footer>
  );
}