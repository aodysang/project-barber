"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import HeroVideo from "@/components/HeroVideo";
import { shop } from "@/data/shop";
import { services } from "@/data/services";
import { barbers } from "@/data/barbers";
import { reviews } from "@/data/reviews";

const heroStats = [
  { value: "4.95", label: "คะแนนเฉลี่ยจากลูกค้า" },
  { value: "15 ปี", label: "ประสบการณ์ช่างอาวุโส" },
  { value: "5 ท่าน", label: "ช่างประจำร้าน" },
  { value: "100%", label: "ฆ่าเชื้ออุปกรณ์ทุกรอบ" },
];

const aiMarqueeWords = [
  "AI Face Scan",
  "Virtual Haircut",
  "Smart Style Match",
  "Live Try-On",
];

export default function Home() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedBarber, setSelectedBarber] = useState("");
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [showAllMobileServices, setShowAllMobileServices] = useState(false);
  const [activeBarberIdx, setActiveBarberIdx] = useState(0);
  const [mobileBarberIdx, setMobileBarberIdx] = useState(0);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const reviewTrackRef = useRef<HTMLDivElement>(null);
  const mobileBarberTrackRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const currentService = services[activeServiceIdx] || services[0];
  const mobileServicesList = showAllMobileServices
    ? services
    : services.slice(0, 4);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedService) params.set("service", selectedService);
    if (selectedBarber) params.set("barber", selectedBarber);
    const query = params.toString();
    router.push(query ? `/book?${query}` : "/book");
  };

  const scrollToReview = (index: number) => {
    const wrappedIndex = (index + reviews.length) % reviews.length;
    setActiveReviewIdx(wrappedIndex);
    const track = reviewTrackRef.current;
    if (!track) return;
    const target = track.children[wrappedIndex] as HTMLElement | undefined;
    if (target) {
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const scrollToMobileBarber = (index: number) => {
    const wrapped = (index + barbers.length) % barbers.length;
    setMobileBarberIdx(wrapped);
    const track = mobileBarberTrackRef.current;
    if (!track) return;
    const target = track.children[wrapped] as HTMLElement | undefined;
    if (target) {
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const handleMobileBarberScroll = () => {
    const track = mobileBarberTrackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDiff = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const diff = Math.abs(center - elCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    if (closest !== mobileBarberIdx) setMobileBarberIdx(closest);
  };

  return (
    <div className="relative min-h-screen bg-[#1A1512] text-[#F7F1E8] overflow-x-clip">
      {/* ==================== AMBIENT SCROLL-PARALLAX BACKGROUND ==================== */}
      <div
        aria-hidden="true"
        className="fixed inset-0 lg:left-[260px] z-0 pointer-events-none overflow-hidden"
      >
        <img
          src="/project-barber/images/hero-barber.jpg"
          alt=""
          style={{
            transform: `translate3d(0, ${-(scrollY * 0.14) % 240}px, 0) scale(1.18)`,
          }}
          className="w-full h-[135vh] object-cover object-center sepia-[18%] contrast-115 opacity-[0.14] transition-transform duration-150 ease-out will-change-transform"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,#140F0C_88%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1512]/80 via-[#1A1512]/60 to-[#140F0C]/90" />
      </div>

      {/* ==================== 1. HERO SECTION ==================== */}
      <section
        id="hero"
        className="relative z-10 border-b border-[#E6C9A2]/15 bg-[#1A1512] overflow-hidden"
      >
        {/* ---------- A. MOBILE-EXCLUSIVE HERO DESIGN (< 1024px) ---------- */}
        <div className="lg:hidden p-3">
          <div className="relative rounded-[26px] overflow-hidden border border-[#E6C9A2]/25 bg-[#140F0C] shadow-2xl">
            <div className="absolute inset-0 z-0 sepia-[15%] contrast-105 brightness-90">
              <HeroVideo />
              <div className="absolute inset-0 bg-gradient-to-b from-[#140F0C]/70 via-[#1A1512]/65 to-[#140F0C]" />
            </div>

            <div className="relative z-10 px-5 pt-10 pb-7 flex flex-col items-center text-center">
              <h1 className="font-serif text-[2.25rem] sm:text-5xl font-bold tracking-tight leading-[1.12] text-[#F7F1E8] drop-shadow">
                ความคลาสสิก
                <span className="block text-[#E6C9A2] mt-0.5">
                  ที่ใส่ได้ทุกวัน
                </span>
              </h1>

              <p className="mt-3 text-xs sm:text-sm text-[#EFE3D3]/80 max-w-sm leading-relaxed">
                ตัด สระ โกนหนวด สไตล์คลาสสิกและโมเดิร์น โดยช่างมืออาชีพประสบการณ์กว่า 15 ปี
              </p>

              <form
                onSubmit={handleQuickBook}
                className="mt-6 w-full max-w-md rounded-2xl bg-[#EFE3D3] text-[#1E1712] p-3 shadow-2xl border border-[#E6C9A2] space-y-2 text-left"
              >
                <div className="relative rounded-xl bg-white/75 border border-[#261E18]/10">
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-transparent text-[#1E1712] font-semibold text-xs px-3.5 py-3 appearance-none focus:outline-none pr-8"
                  >
                    <option value="">เลือกบริการ (เริ่มต้น 80฿)</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.price}฿ · {s.duration} นาที)
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#544437] text-[10px]">
                    ▼
                  </span>
                </div>

                <div className="relative rounded-xl bg-white/75 border border-[#261E18]/10">
                  <select
                    value={selectedBarber}
                    onChange={(e) => setSelectedBarber(e.target.value)}
                    className="w-full bg-transparent text-[#1E1712] font-semibold text-xs px-3.5 py-3 appearance-none focus:outline-none pr-8"
                  >
                    <option value="">เลือกช่างประจำร้าน (5 ท่าน)</option>
                    {barbers.map((b) => (
                      <option key={b.id} value={b.barberNumber}>
                        {b.name} — {b.badge}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#544437] text-[10px]">
                    ▼
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#241C16] active:scale-[0.98] text-[#F5EBDD] font-bold text-xs tracking-wider uppercase shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>จองคิวตัดผมทันที</span>
                  <span className="text-[#E6C9A2]">→</span>
                </button>
              </form>

              <div className="mt-5 w-full max-w-md grid grid-cols-2 gap-2">
                {heroStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="py-2.5 px-3 rounded-xl bg-[#241D18]/85 backdrop-blur-md border border-[#E6C9A2]/20 flex items-center justify-between gap-2 text-left"
                  >
                    <span className="font-serif text-lg font-bold text-[#E6C9A2] shrink-0">
                      {stat.value}
                    </span>
                    <span className="text-[10px] text-[#EFE3D3]/75 leading-tight text-right">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- B. DESKTOP HERO DESIGN (>= 1024px) ---------- */}
        <div className="hidden lg:flex relative min-h-[90svh] flex-col justify-center">
          <div className="absolute inset-0 z-0 sepia-[15%] contrast-105 brightness-90">
            <HeroVideo />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1512]/92 via-[#1A1512]/60 to-[#1A1512]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1512] via-transparent to-[#140F0C]/45" />
          </div>

          <div className="relative z-10 w-full max-w-6xl mx-auto px-12 py-16">
            <div className="max-w-4xl">
              <div className="border-l-2 border-[#E6C9A2]/70 pl-5 mb-6 max-w-lg">
                <p className="text-sm text-[#EFE3D3]/85 leading-relaxed">
                  {shop.description}
                </p>
                <p className="mt-2.5 font-serif italic text-2xl text-[#E6C9A2]">
                  Veera Barber
                </p>
              </div>

              <h1 className="text-5xl xl:text-7xl font-serif font-semibold tracking-tight leading-[1.1] text-[#F7F1E8]">
                ความคลาสสิก<span className="text-[#E6C9A2]">ที่ใส่ได้ทุกวัน</span>
              </h1>

              <form
                onSubmit={handleQuickBook}
                className="mt-8 p-2 rounded-full bg-[#EFE3D3] text-[#1E1712] border border-[#E6C9A2]/60 shadow-2xl flex items-center gap-2 max-w-2xl"
              >
                <div className="flex-1 relative">
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-transparent text-[#1E1712] font-medium text-sm px-4 py-3 rounded-full appearance-none focus:outline-none cursor-pointer pr-8"
                  >
                    <option value="" className="bg-[#EFE3D3] text-[#1E1712]">
                      เลือกบริการ (ทั้งหมด 8 รายการ)
                    </option>
                    {services.map((s) => (
                      <option
                        key={s.id}
                        value={s.id}
                        className="bg-[#EFE3D3] text-[#1E1712]"
                      >
                        {s.name} ({s.price}฿ · {s.duration} นาที)
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#544437] text-[10px]">
                    ▼
                  </span>
                </div>

                <div className="h-7 w-px bg-[#261E18]/15" />

                <div className="flex-1 relative">
                  <select
                    value={selectedBarber}
                    onChange={(e) => setSelectedBarber(e.target.value)}
                    className="w-full bg-transparent text-[#1E1712] font-medium text-sm px-4 py-3 rounded-full appearance-none focus:outline-none cursor-pointer pr-8"
                  >
                    <option value="" className="bg-[#EFE3D3] text-[#1E1712]">
                      เลือกช่างประจำร้าน (5 ท่าน)
                    </option>
                    {barbers.map((b) => (
                      <option
                        key={b.id}
                        value={b.barberNumber}
                        className="bg-[#EFE3D3] text-[#1E1712]"
                      >
                        {b.name} — {b.badge}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#544437] text-[10px]">
                    ▼
                  </span>
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-[#241C16] hover:bg-[#140F0C] active:scale-[0.98] text-[#F5EBDD] font-semibold text-sm tracking-wider uppercase transition-all shrink-0 cursor-pointer shadow-md"
                >
                  จองคิวเลย
                </button>
              </form>

              <div className="mt-14 grid grid-cols-4 gap-4 max-w-3xl">
                {heroStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="py-4 px-5 rounded-2xl bg-[#241D18]/85 backdrop-blur-md border border-[#E6C9A2]/20 text-center flex flex-col items-center justify-center shadow-lg"
                  >
                    <span className="font-serif text-3xl font-semibold text-[#E6C9A2]">
                      {stat.value}
                    </span>
                    <span className="mt-1 text-xs text-[#EFE3D3]/75">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. SERVICES & PRICING SECTION ==================== */}
      <section
        id="services"
        className="relative z-10 px-4 sm:px-10 lg:px-12 py-12 sm:py-24 border-b border-[#E6C9A2]/15 bg-[#1A1512]/90 backdrop-blur-[1px] scroll-mt-14 lg:scroll-mt-0"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 sm:mb-12">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#E6C9A2]" />
              <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#E6C9A2] font-medium">
                เมนูบริการ
              </p>
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-serif font-semibold text-[#F7F1E8]">
              บริการและอัตราค่าบริการ
            </h2>
          </div>

          {/* ---------- A. MOBILE COMPACT INTERACTIVE MENU (< 1024px) ---------- */}
          <div className="lg:hidden space-y-4">
            <div className="rounded-2xl border border-[#E6C9A2]/30 bg-[#241D18] overflow-hidden shadow-xl">
              <div className="relative h-44 sm:h-56 w-full bg-[#140F0C]">
                <img
                  src={currentService.image}
                  alt={currentService.name}
                  className="w-full h-full object-cover sepia-[10%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241D18] via-[#241D18]/45 to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1A1512]/85 backdrop-blur-md border border-[#E6C9A2]/30 text-[10px] font-mono text-[#E6C9A2]">
                  {currentService.category} · {currentService.duration} นาที
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#F7F1E8]">
                    {currentService.name}
                  </h3>
                  <span className="font-mono text-xl font-bold text-[#E6C9A2]">
                    {currentService.price}฿
                  </span>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-3">
                <p className="text-xs text-[#EFE3D3]/75 line-clamp-2 flex-1">
                  {currentService.description}
                </p>
                <Link
                  href={`/book?service=${currentService.id}`}
                  className="shrink-0 px-4 py-2.5 rounded-full bg-[#EFE3D3] active:scale-95 text-[#1A1512] text-xs font-bold shadow-md transition-transform"
                >
                  จองบริการนี้ →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {mobileServicesList.map((service, idx) => {
                const isSelected = activeServiceIdx === idx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#EFE3D3] text-[#1A1512] border-[#E6C9A2] shadow-md"
                        : "bg-[#241D18] text-[#F7F1E8] border-[#E6C9A2]/15 active:bg-[#2B231D]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected ? "text-[#8C6842]" : "text-[#E6C9A2]"
                        }`}
                      >
                        {service.price}฿
                      </span>
                      <span
                        className={`text-[10px] ${
                          isSelected ? "text-[#544437]" : "text-[#EFE3D3]/50"
                        }`}
                      >
                        {service.duration} น.
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold truncate">
                      {service.name}
                    </p>
                  </button>
                );
              })}
            </div>

            {services.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllMobileServices((prev) => !prev)}
                className="w-full py-2.5 rounded-xl border border-[#E6C9A2]/25 bg-[#241D18]/70 text-xs font-semibold text-[#E6C9A2] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>
                  {showAllMobileServices
                    ? "ย่อรายการบริการ"
                    : `ดูบริการทั้งหมด (${services.length} รายการ)`}
                </span>
                <span>{showAllMobileServices ? "▲" : "▼"}</span>
              </button>
            )}
          </div>

          {/* ---------- B. DESKTOP MENU & PREVIEW (>= 1024px) ---------- */}
          <div className="hidden lg:grid grid-cols-12 gap-12 items-start">
            <div className="col-span-8 space-y-5">
              {services.map((service, idx) => {
                const isSelected = activeServiceIdx === idx;
                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`group cursor-pointer rounded-xl transition-colors p-3 -mx-3 border ${
                      isSelected
                        ? "bg-[#241D18] border-[#E6C9A2]/30"
                        : "border-transparent hover:bg-[#241D18]/60"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <h3
                        className={`text-lg font-semibold transition-colors shrink-0 ${
                          isSelected
                            ? "text-[#E6C9A2]"
                            : "text-[#F7F1E8] group-hover:text-[#E6C9A2]"
                        }`}
                      >
                        {service.name}
                      </h3>

                      <div className="flex-1 border-b border-dotted border-[#E6C9A2]/25 translate-y-[-4px]" />

                      <span className="font-mono text-lg font-semibold text-[#E6C9A2] shrink-0">
                        {service.price}฿
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-4">
                      <p className="text-xs text-[#EFE3D3]/65">
                        {service.duration} นาที · {service.description}
                      </p>
                      <Link
                        href={`/book?service=${service.id}`}
                        className="text-[11px] text-[#E6C9A2] font-medium opacity-90 hover:opacity-100 hover:underline shrink-0"
                      >
                        จองบริการ →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="col-span-4">
              <div className="relative p-2.5 rounded-2xl border border-[#E6C9A2]/35 bg-[#241D18] shadow-xl">
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#140F0C]">
                  <img
                    src={currentService.image}
                    alt={currentService.name}
                    className="w-full h-full object-cover sepia-[12%] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1512] via-[#1A1512]/35 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#E6C9A2] font-medium">
                      {currentService.category} · {currentService.duration} นาที
                    </span>
                    <div className="flex items-baseline justify-between gap-2 mt-1">
                      <h4 className="text-lg font-semibold text-[#F7F1E8]">
                        {currentService.name}
                      </h4>
                      <span className="font-mono text-lg font-bold text-[#E6C9A2]">
                        {currentService.price}฿
                      </span>
                    </div>
                    <Link
                      href={`/book?service=${currentService.id}`}
                      className="mt-3 block w-full text-center py-2.5 rounded-xl bg-[#EFE3D3] hover:bg-[#E6C9A2] text-[#1A1512] text-xs font-bold tracking-wider transition-all shadow-md"
                    >
                      จอง{currentService.name}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. BARBERS TEAM SECTION ==================== */}
      <section
        id="barbers"
        className="relative z-10 py-14 sm:py-24 border-b border-[#E6C9A2]/15 bg-[#211A16]/85 scroll-mt-14 lg:scroll-mt-0 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-10 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-7 sm:mb-12">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#E6C9A2]" />
                <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#E6C9A2] font-medium">
                  ช่างของเรา
                </p>
              </div>
              <h2 className="mt-2 text-2xl sm:text-4xl font-serif font-semibold text-[#F7F1E8]">
                ทีมช่างมืออาชีพ
              </h2>
              <p className="lg:hidden text-[11px] text-[#EFE3D3]/60 mt-1">
                ปัดซ้าย-ขวาเพื่อเลือกช่างประจำร้าน →
              </p>
            </div>

            <Link
              href="/barbers"
              className="text-xs font-medium text-[#E6C9A2] hover:underline shrink-0"
            >
              ดูทั้งหมด →
            </Link>
          </div>
        </div>

        {/* ---------- A. MOBILE HORIZONTAL SWIPE CAROUSEL (< 1024px) ---------- */}
        <div className="lg:hidden">
          <div
            ref={mobileBarberTrackRef}
            onScroll={handleMobileBarberScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 sm:px-10 pb-2 no-scrollbar"
          >
            {barbers.map((barber, idx) => (
              <div
                key={barber.id}
                className="snap-center shrink-0 w-[82%] max-w-[330px] rounded-[24px] overflow-hidden border border-[#E6C9A2]/25 bg-[#1A1512] shadow-xl relative aspect-[3/4]"
              >
                <img
                  src={barber.photo}
                  alt={barber.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140F0C] via-[#140F0C]/55 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#1A1512]/80 backdrop-blur-md border border-[#E6C9A2]/30 font-mono text-[11px] font-bold text-[#E6C9A2]">
                    0{idx + 1} / 0{barbers.length}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFE3D3] text-[#1A1512] text-[10px] font-bold truncate max-w-[65%]">
                    {barber.badge}
                  </span>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-[#F7F1E8]">
                    {barber.name}
                  </h3>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#E6C9A2] mt-0.5">
                    {barber.title}
                  </p>
                  <p className="text-xs text-[#EFE3D3]/80 mt-2 line-clamp-1">
                    ประสบการณ์ {barber.experience} · {barber.favoriteCut}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-[#E6C9A2]/15 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-[#F7F1E8]">
                      <span className="text-[#E6C9A2]">★</span>
                      <span className="font-mono font-bold">
                        {barber.rating.toFixed(1)}
                      </span>
                      <span className="text-[#EFE3D3]/55 text-[11px]">
                        ({barber.reviewCount})
                      </span>
                    </div>

                    <Link
                      href={`/book?barber=${barber.barberNumber}`}
                      className="px-4 py-2 rounded-full bg-[#EFE3D3] active:scale-95 text-[#1A1512] text-xs font-bold shadow-md transition-transform"
                    >
                      จองคิว{barber.name} →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {barbers.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => scrollToMobileBarber(idx)}
                aria-label={`ดู${b.name}`}
                className={`h-1.5 rounded-full transition-all ${
                  mobileBarberIdx === idx
                    ? "w-7 bg-[#E6C9A2]"
                    : "w-2 bg-[#EFE3D3]/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ---------- B. DESKTOP ACCORDION CARDS (>= 1024px) ---------- */}
        <div className="hidden lg:block max-w-6xl mx-auto px-12">
          <div className="flex rounded-2xl border border-[#E6C9A2]/25 bg-[#241D18] h-[520px] overflow-hidden shadow-xl">
            {barbers.map((barber, idx) => {
              const isExpanded = activeBarberIdx === idx;
              const numberLabel = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={barber.id}
                  onMouseEnter={() => setActiveBarberIdx(idx)}
                  onClick={() => setActiveBarberIdx(idx)}
                  className={`relative min-w-0 border-r last:border-r-0 border-[#E6C9A2]/20 transition-all duration-500 ease-out cursor-pointer overflow-hidden flex flex-col justify-between ${
                    isExpanded
                      ? "flex-[3.2] bg-[#2A221C]"
                      : "flex-[1] bg-[#1E1713] hover:bg-[#241D18]"
                  }`}
                >
                  <div className="absolute inset-0 h-full w-full overflow-hidden">
                    <img
                      src={barber.photo}
                      alt={barber.name}
                      className={`w-full h-full object-cover object-top transition-all duration-700 ${
                        isExpanded
                          ? "sepia-[10%] scale-100 opacity-70"
                          : "grayscale opacity-40 scale-105"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isExpanded
                          ? "bg-gradient-to-t from-[#1A1512] via-[#1A1512]/55 to-transparent"
                          : "bg-gradient-to-t from-[#1A1512] via-[#1A1512]/75 to-[#1A1512]/35"
                      }`}
                    />
                  </div>

                  <div className="relative z-10 p-6 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#E6C9A2] shrink-0">
                      {numberLabel}
                    </span>
                    {isExpanded && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] border border-[#E6C9A2]/40 bg-[#1A1512]/80 text-[#E6C9A2] truncate">
                        {barber.badge}
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 p-6 mt-auto">
                    <h3 className="text-xl font-semibold text-[#F7F1E8] truncate">
                      {barber.name}
                    </h3>
                    <p className="text-[11px] tracking-[0.12em] uppercase text-[#E6C9A2] mt-1 truncate">
                      {barber.title}
                    </p>

                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isExpanded
                          ? "max-h-60 opacity-100 mt-3"
                          : "max-h-0 opacity-0 mt-0"
                      }`}
                    >
                      <p className="text-xs text-[#EFE3D3]/80 leading-relaxed line-clamp-2">
                        ประสบการณ์ {barber.experience} · เชี่ยวชาญ{" "}
                        {barber.favoriteCut}
                      </p>

                      <div className="mt-2 flex items-center gap-2 text-xs text-[#F7F1E8]">
                        <span className="text-[#E6C9A2]">★</span>
                        <span className="font-mono">
                          {barber.rating.toFixed(1)} ({barber.reviewCount})
                        </span>
                      </div>

                      <div className="mt-4">
                        <Link
                          href={`/book?barber=${barber.barberNumber}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-block px-5 py-2.5 rounded-xl bg-[#EFE3D3] hover:bg-[#E6C9A2] text-[#1A1512] text-xs font-bold tracking-wider transition-all shadow-md"
                        >
                          จองคิว{barber.name}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 4. STANDARDS SECTION ==================== */}
      <section
        id="standards"
        className="relative z-10 px-4 sm:px-10 lg:px-12 py-14 sm:py-20 border-b border-[#E6C9A2]/15 bg-[#1A1512]/90 scroll-mt-14 lg:scroll-mt-0"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-[#E6C9A2]" />
            <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#E6C9A2] font-medium">
              HYGIENE &amp; QUALITY
            </p>
          </div>
          <h2 className="mt-2 text-2xl sm:text-4xl font-serif font-semibold text-[#F7F1E8] mb-7 sm:mb-10">
            มาตรฐานความสะอาดและการบริการ
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {shop.standards.map((item, idx) => (
              <div
                key={item.id}
                className="p-4 sm:p-6 rounded-2xl bg-[#241D18] border border-[#E6C9A2]/15 hover:border-[#E6C9A2]/40 transition-colors flex flex-col justify-between shadow-md"
              >
                <div>
                  <span className="font-mono text-xs text-[#E6C9A2] font-semibold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-sm sm:text-lg font-semibold text-[#F7F1E8] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-[#EFE3D3]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. AI TRY-ON BANNER ==================== */}
      <section className="relative z-10 border-b border-[#E6C9A2]/15 bg-[#211A16] overflow-hidden">
        <div
          aria-hidden="true"
          className="py-4 sm:py-7 border-b border-[#E6C9A2]/15 bg-[#16110E] overflow-hidden select-none"
        >
          <div className="animate-marquee-right items-center">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center shrink-0">
                {aiMarqueeWords.map((word) => (
                  <div key={`${loopIdx}-${word}`} className="flex items-center">
                    <span className="font-serif text-2xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#EFE3D3] px-5 sm:px-9 whitespace-nowrap">
                      {word}
                    </span>
                    <span className="font-serif text-xl sm:text-4xl text-[#E6C9A2] font-light">
                      /
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 sm:px-10 lg:px-12 py-10 sm:py-16">
          <div className="max-w-6xl mx-auto p-6 sm:p-10 rounded-3xl bg-[#EFE3D3] text-[#1E1712] border border-[#E6C9A2] shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#8C6842] font-bold">
                AI STYLE MATCH
              </span>
              <h2 className="mt-1.5 text-xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1A1512] leading-snug">
                ไม่แน่ใจว่าตัดทรงไหนดี? ให้ AI ช่วยวิเคราะห์โครงหน้าก่อนตัด
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#544437] leading-relaxed">
                สแกนรูปหน้าผ่านกล้องหรืออัปโหลดภาพ ระบบจะวิเคราะห์รูปหน้าและจำลองทรงผมยอดฮิตให้เห็นภาพจริงก่อนเดินเข้าร้าน
              </p>
            </div>
            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2.5 sm:gap-3 shrink-0">
              <Link
                href="/try"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-full bg-[#241C16] hover:bg-[#140F0C] text-[#F5EBDD] font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                AI ลองทรง ฟรี ✦
              </Link>
              <Link
                href="/hairstyles"
                className="w-full sm:w-auto text-center px-6 py-3 rounded-full border border-[#261E18]/25 hover:bg-[#261E18]/10 text-[#1E1712] text-xs sm:text-sm font-semibold transition-all"
              >
                ดูแคตตาล็อกทรงผม
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. CUSTOMER REVIEWS SECTION ==================== */}
      <section
        id="reviews"
        className="relative z-10 py-16 sm:py-28 border-b border-[#E6C9A2]/15 overflow-hidden scroll-mt-14 lg:scroll-mt-0"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/project-barber/images/hero-barber.jpg"
            alt="บรรยากาศการตัดผม Veera Barber"
            className="w-full h-full object-cover object-center sepia-[15%] contrast-110 brightness-[0.32]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1512]/95 via-[#1A1512]/80 to-[#1A1512]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1512] via-transparent to-[#211A16]/75" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-10 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#E6C9A2]" />
                <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#E6C9A2] font-medium">
                  CLIENT TESTIMONIALS
                </p>
              </div>
              <h2 className="mt-2 text-2xl sm:text-4xl font-serif font-semibold text-[#F7F1E8]">
                เสียงตอบรับจากลูกค้าจริง
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollToReview(activeReviewIdx - 1)}
                aria-label="รีวิวก่อนหน้า"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E6C9A2]/30 hover:border-[#E6C9A2] bg-[#241D18]/80 text-[#F7F1E8] hover:text-[#E6C9A2] flex items-center justify-center transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollToReview(activeReviewIdx + 1)}
                aria-label="รีวิวถัดไป"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E6C9A2]/30 hover:border-[#E6C9A2] bg-[#241D18]/80 text-[#F7F1E8] hover:text-[#E6C9A2] flex items-center justify-center transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto pl-4 sm:pl-10 lg:pl-12">
          <div
            ref={reviewTrackRef}
            className="flex gap-8 sm:gap-16 overflow-x-auto snap-x snap-mandatory no-scrollbar pr-8 sm:pr-24"
          >
            {reviews.map((rev, idx) => {
              const initials = rev.customerName
                .replace(/^คุณ/, "")
                .trim()
                .slice(0, 2)
                .toUpperCase();

              return (
                <article
                  key={rev.id}
                  onClick={() => scrollToReview(idx)}
                  className="snap-start shrink-0 w-[86%] sm:w-[72%] lg:w-[68%] cursor-pointer group"
                >
                  <svg
                    className="w-8 h-8 sm:w-11 sm:h-11 text-[#E6C9A2] mb-4 sm:mb-5"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13 6H4v11h5.2c-.3 3.1-1.9 5.3-5.2 6.7V28c6.2-1.7 9-6.1 9-12.5V6zm15 0h-9v11h5.2c-.3 3.1-1.9 5.3-5.2 6.7V28c6.2-1.7 9-6.1 9-12.5V6z" />
                  </svg>

                  <blockquote className="font-serif text-lg sm:text-3xl lg:text-[32px] font-normal text-[#F7F1E8] leading-[1.45] tracking-tight">
                    {rev.comment}
                  </blockquote>

                  <div className="mt-6 sm:mt-7 flex items-center gap-3.5 sm:gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#E6C9A2]/50 bg-[#241D18] flex items-center justify-center font-serif text-sm font-semibold text-[#E6C9A2] shrink-0">
                      {initials}
                    </div>

                    <div>
                      <p className="text-sm sm:text-base font-semibold text-[#F7F1E8]">
                        {rev.customerName}
                      </p>
                      <p className="text-xs text-[#EFE3D3]/65 mt-0.5">
                        {rev.service} · โดย{rev.barberName} ({rev.date})
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-xs">
                        <span className="text-[#E6C9A2] tracking-wider">
                          {"★".repeat(rev.rating)}
                        </span>
                        <span className="font-mono text-[#EFE3D3]/85">
                          {rev.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 sm:mt-10 flex items-center gap-2">
            {reviews.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                onClick={() => scrollToReview(idx)}
                aria-label={`ไปยังรีวิวที่ ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeReviewIdx === idx
                    ? "w-8 bg-[#E6C9A2]"
                    : "w-2 bg-[#EFE3D3]/25 hover:bg-[#EFE3D3]/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

{/* ==================== 7. ABOUT & CONTACT SECTION ==================== */}
      <section
        id="about"
        className="relative z-10 px-4 sm:px-10 lg:px-12 py-14 sm:py-20 bg-[#1A1512]/90 scroll-mt-14 lg:scroll-mt-0"
      >
        <div
          id="contact"
          className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start scroll-mt-14 lg:scroll-mt-0"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#E6C9A2]" />
              <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#E6C9A2] font-medium">
                ABOUT VEERA BARBER
              </p>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-serif font-semibold text-[#F7F1E8]">
              ทำไมลูกค้าย่านแจ้งวัฒนะถึงเลือกเรา
            </h2>
            <ul className="mt-5 space-y-3">
              {shop.highlights.map((hl, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-xs sm:text-sm text-[#EFE3D3]/85 leading-relaxed"
                >
                  <span className="text-[#E6C9A2] font-bold mt-0.5">✓</span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#1A120E] border border-[#E6C9A2]/20 shadow-xl space-y-5">
            <div>
              <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#E6C9A2] font-medium">
                VISIT US
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-serif font-semibold text-[#F7F1E8]">
                ติดต่อ &amp; เวลาทำการ
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#EFE3D3]/80 leading-relaxed">
              {shop.address}
            </p>

            <a
              href={`tel:${shop.phone.replace(/-/g, "")}`}
              className="flex items-center gap-2.5 text-lg sm:text-xl font-mono font-bold text-[#F7F1E8] hover:text-[#E6C9A2] transition-colors"
            >
              <svg
                className="w-5 h-5 text-[#9A7A56] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              <span>{shop.phone}</span>
            </a>

            <div className="pt-4 border-t border-[#E6C9A2]/15 space-y-2 text-xs sm:text-sm">
              {shop.openHours.map((oh, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 text-[#EFE3D3]/85"
                >
                  <span>{oh.day}</span>
                  <span className="font-mono font-semibold text-[#E6C9A2]">
                    {oh.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={
                  shop.mapUrl ||
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    shop.address ||
                      "ซอยแจ้งวัฒนะ-ปากเกร็ด 28 ต.บางตลาด อ.ปากเกร็ด จ.นนทบุรี 11120"
                  )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl border border-[#E6C9A2]/30 bg-[#241D18] hover:bg-[#EFE3D3] hover:text-[#1A1512] text-[#F7F1E8] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>เปิด Google Maps</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}