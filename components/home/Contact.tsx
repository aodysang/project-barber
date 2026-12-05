"use client";

import { useState } from "react";
import Link from "next/link";
import { shop } from "@/data/shop";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const rawNumber = shop.phone.replace(/[^0-9]/g, "") || shop.phone;
    navigator.clipboard.writeText(rawNumber);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 lg:scroll-mt-20 bg-[#1A1512] py-12 sm:py-20 lg:py-28 text-[#F7F1E8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Warm Espresso card */}
        <div className="rounded-[22px] sm:rounded-[28px] bg-[#241D18] p-6 sm:p-12 lg:p-16 border border-[#E6C9A2]/20 shadow-2xl">
          {/* Header row */}
          <div className="mb-8 sm:mb-12">
            <p className="eyebrow font-mono text-xs sm:text-sm text-[#E6C9A2] mb-1.5">
              Find Us
            </p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[#F7F1E8]">
              แล้วมาเจอกันที่ Veera Barber
            </h2>
          </div>

          {/* 2-column grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start">
            {/* Left column */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <p className="text-[#EFE3D3]/55 text-xs font-mono uppercase tracking-wider mb-2">
                  เบอร์โทรศัพท์
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href={`tel:${shop.phone.replace(/[^0-9]/g, "")}`}
                    className="font-mono text-2xl sm:text-4xl font-bold text-[#F7F1E8] hover:text-[#E6C9A2] tracking-tight transition-colors"
                  >
                    {shop.phone}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="px-4 py-2 sm:px-3.5 sm:py-1.5 rounded-full border border-[#E6C9A2]/30 bg-[#E6C9A2]/10 text-xs font-mono text-[#E6C9A2] hover:bg-[#E6C9A2]/20 active:scale-95 transition-all cursor-pointer"
                  >
                    {copied ? "คัดลอกแล้ว ✓" : "Copy"}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-[#EFE3D3]/55 text-xs font-mono uppercase tracking-wider mb-2">
                  ที่อยู่ร้าน
                </p>
                <p className="text-[#F7F1E8]/90 text-sm sm:text-base leading-relaxed">
                  {shop.address}
                </p>
                <p className="text-[#EFE3D3]/50 text-xs mt-1.5">
                  ใกล้เซ็นทรัลแจ้งวัฒนะ · มีที่จอดรถ
                </p>
              </div>

              <div>
                <a
                  href={shop.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full border border-[#E6C9A2]/30 bg-[#1A1512]/60 hover:bg-[#1A1512] active:scale-[0.98] text-[#F7F1E8] text-xs sm:text-sm font-semibold transition-all"
                >
                  <svg
                    className="w-4 h-4 text-[#E6C9A2] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  ดูแผนที่บน Google Maps
                </a>
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col justify-between h-full space-y-6 sm:space-y-8 pt-6 border-t border-[#E6C9A2]/15 lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#E6C9A2]/15 lg:pl-12">
              <div>
                <p className="text-[#EFE3D3]/55 text-xs font-mono uppercase tracking-wider mb-3">
                  เวลาทำการ
                </p>
                <div className="divide-y divide-[#E6C9A2]/15 border-y border-[#E6C9A2]/15">
                  {shop.openHours.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-2.5 sm:py-3 text-xs sm:text-sm gap-4"
                    >
                      <span className="text-[#EFE3D3]/80">{h.day}</span>
                      <span className="font-mono text-[#E6C9A2] font-semibold shrink-0">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-1 sm:pt-2">
                <Link
                  href="/book"
                  className="w-full rounded-full bg-[#E6C9A2] text-[#1A1512] hover:bg-[#F2DCBC] active:scale-[0.98] text-sm py-3.5 font-bold shadow-xl transition-all text-center flex items-center justify-center"
                >
                  จองคิวออนไลน์
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}