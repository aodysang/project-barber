"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { shop } from "@/data/shop";
import { services } from "@/data/services";
import { barbers } from "@/data/barbers";
import HeroVideo from "@/components/HeroVideo";

export default function Hero() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedBarber, setSelectedBarber] = useState("");
  const router = useRouter();

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedService) params.set("service", selectedService);
    if (selectedBarber) params.set("barber", selectedBarber);
    const query = params.toString();
    router.push(query ? `/book?${query}` : "/book");
  };

  return (
    <section
      id="hero"
      className="min-h-[calc(100svh-4rem)] lg:min-h-[100svh] p-2.5 sm:p-4 bg-[#1A1512]"
    >
      {/* Inner Card */}
      <div className="relative h-full min-h-[calc(100svh-5.25rem)] lg:min-h-[calc(100svh-32px)] rounded-[22px] sm:rounded-[28px] overflow-hidden flex flex-col justify-between border border-[#E6C9A2]/15 shadow-2xl">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <HeroVideo />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1512]/55 via-[#1A1512]/40 to-[#1A1512]/90 pointer-events-none" />
        </div>

        {/* Center Content: Headline & Quick-Booking Bar */}
        <div className="relative z-10 w-full max-w-4xl mx-auto flex-1 flex flex-col items-center justify-center pt-12 pb-8 sm:pt-20 sm:pb-12 px-4 sm:px-6 text-center">
          <span className="inline-block mb-3 px-3.5 py-1 rounded-full bg-[#241D18]/80 backdrop-blur-md border border-[#E6C9A2]/30 text-[11px] sm:text-xs font-mono tracking-[0.22em] text-[#E6C9A2] uppercase">
            VEERA BARBER · SINCE 2011
          </span>

          <h1 className="w-full text-center text-[#F7F1E8] font-semibold text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[5rem] leading-[1.12] tracking-tight drop-shadow-sm">
            ความคลาสสิก
            <br />
            <span className="text-[#E6C9A2]">ที่ใส่ได้ทุกวัน</span>
          </h1>

          {/* Quick-booking bar (Light Cream pill) */}
          <form
            onSubmit={handleQuickBook}
            className="mt-6 sm:mt-9 w-full max-w-2xl mx-auto rounded-[20px] sm:rounded-full bg-[#EFE3D3] text-[#1E1712] p-2 sm:p-2.5 shadow-2xl border border-[#E6C9A2]/40 flex flex-col sm:flex-row items-stretch sm:items-center gap-1 sm:gap-2"
          >
            {/* Select Service */}
            <div className="flex-1 relative border-b border-[#261E18]/15 sm:border-b-0">
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-transparent text-[#1E1712] text-sm font-medium px-4 py-3 sm:py-2.5 rounded-t-xl sm:rounded-full appearance-none focus:outline-none cursor-pointer pr-10"
              >
                <option value="">เลือกบริการ</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.price}฿)
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-[#544437]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Divider (Desktop) */}
            <div className="hidden sm:block w-px h-6 bg-[#261E18]/15 shrink-0" />

            {/* Select Barber */}
            <div className="flex-1 relative">
              <select
                value={selectedBarber}
                onChange={(e) => setSelectedBarber(e.target.value)}
                className="w-full bg-transparent text-[#1E1712] text-sm font-medium px-4 py-3 sm:py-2.5 rounded-b-xl sm:rounded-full appearance-none focus:outline-none cursor-pointer pr-10"
              >
                <option value="">เลือกช่าง</option>
                {barbers.map((b) => (
                  <option key={b.id} value={b.barberNumber}>
                    {b.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-[#544437]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-1 sm:mt-0 w-full sm:w-auto shrink-0 bg-[#241C16] text-[#F5EBDD] font-semibold text-sm px-7 py-3.5 sm:py-3 rounded-xl sm:rounded-full hover:bg-[#140F0C] active:scale-[0.98] transition-all shadow-md cursor-pointer"
            >
              จองคิวทันที
            </button>
          </form>
        </div>

        {/* Bottom Row inside Hero */}
        <div className="relative z-10 px-5 pb-6 pt-2 sm:px-8 sm:pb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-4 pointer-events-auto">
          <div className="max-w-sm text-left">
            <p className="text-xs sm:text-sm text-[#EFE3D3]/85 leading-relaxed drop-shadow-sm line-clamp-2 sm:line-clamp-none">
              {shop.description}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F7F1E8] font-medium drop-shadow-sm justify-start sm:justify-end text-left sm:text-right">
            <svg className="w-4 h-4 text-[#E6C9A2] shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span>{shop.shortAddress} · เปิดทุกวัน 08:30–21:00 น.</span>
          </div>
        </div>
      </div>
    </section>
  );
}