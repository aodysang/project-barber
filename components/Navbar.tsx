"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { shop } from "@/data/shop";

const navLinks = [
  { label: "หน้าแรก", href: "/", sectionId: "hero" },
  { label: "ลองทรงผม", href: "/try" },
  { label: "บริการและราคา", href: "/#services", sectionId: "services" },
  { label: "ทีมช่างของเรา", href: "/#barbers", sectionId: "barbers" },
  { label: "มาตรฐานร้าน", href: "/#standards", sectionId: "standards" },
  { label: "เกี่ยวกับเรา", href: "/#about", sectionId: "about" },
  { label: "ติดต่อเรา", href: "/#contact", sectionId: "contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("hero");
  const isManualScrollingRef = useRef(false);
  const scrollLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isBookingPage = pathname === "/book" || pathname === "/booking";

  const lockManualScroll = (durationMs = 700) => {
    isManualScrollingRef.current = true;
    if (scrollLockTimerRef.current) {
      clearTimeout(scrollLockTimerRef.current);
    }
    scrollLockTimerRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, durationMs);
  };

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["hero", "services", "barbers", "standards", "about", "contact"];

    const handleScroll = () => {
      if (isManualScrollingRef.current) return;

      if (window.scrollY < 100) {
        setActiveHash("hero");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveHash("contact");
        return;
      }

      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveHash(current);
    };

    if (window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        lockManualScroll(750);
        setActiveHash(targetId);
        const topOffset = window.innerWidth < 1024 ? 64 : 0;
        const y = targetEl.getBoundingClientRect().top + window.scrollY - topOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    };
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { label: string; href: string; sectionId?: string }
  ) => {
    setMobileMenuOpen(false);

    if (!link.sectionId) return;

    if (pathname === "/") {
      e.preventDefault();
      setActiveHash(link.sectionId);
      lockManualScroll(750);

      if (link.sectionId === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const targetEl = document.getElementById(link.sectionId);
      if (targetEl) {
        const topOffset = window.innerWidth < 1024 ? 64 : 0;
        const y = targetEl.getBoundingClientRect().top + window.scrollY - topOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    } else {
      e.preventDefault();
      router.push(link.href);
    }
  };

  const isLinkActive = (link: { href: string; sectionId?: string }) => {
    if (!link.sectionId) {
      return pathname === link.href;
    }
    if (pathname !== "/") return false;
    return activeHash === link.sectionId;
  };

  return (
    <>
      {/* ================= DESKTOP LEFT SIDEBAR (Light Cream #EFE3D3) ================= */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 w-[260px] bg-[#EFE3D3] border-r border-[#261E18]/10 z-50 flex-col justify-between px-6 py-8 select-none text-[#261E18]">
        <div>
          <Link
            href="/"
            onClick={(e) =>
              handleNavClick(e, { label: "หน้าแรก", href: "/", sectionId: "hero" })
            }
            className="group block px-2"
          >
            <div className="flex items-center gap-3">
              <img
                src="/project-barber/hairstyles/logo.png"
                alt="Veera Barber Logo"
                className="w-10 h-10 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <span className="block font-serif text-xl font-bold tracking-[0.18em] text-[#1E1712] uppercase leading-none">
                  VEERA
                </span>
                <span className="block mt-1 text-[10px] tracking-[0.22em] text-[#7D6348] uppercase font-semibold">
                  BARBER
                </span>
              </div>
            </div>
          </Link>

          <div className="my-6 h-px bg-[#261E18]/10" />

          <nav className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`group flex items-center justify-between py-2.5 px-3.5 rounded-xl text-[14px] transition-colors duration-150 ${
                    isActive
                      ? "text-[#1E1712] font-semibold bg-gradient-to-r from-[#D8B78E]/75 to-[#E5C9A6]/40 shadow-xs"
                      : "text-[#544437] hover:text-[#1E1712] hover:bg-[#261E18]/[0.05]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-opacity duration-150 ${
                      isActive
                        ? "bg-[#8C6842] opacity-100"
                        : "bg-[#8C6842] opacity-0 group-hover:opacity-60"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Warm Luxury Action Buttons */}
        <div className="space-y-4">
          <div className="space-y-2.5">
            {/* Dark Pill Button with Gold Border & Single Sparkle */}
            <Link
              href="/try"
              className="group relative w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#C9A679] bg-[#1E1712] hover:bg-[#140F0B] text-[#E6C9A2] text-[13px] font-semibold tracking-wide shadow-[0_6px_18px_rgba(30,23,18,0.22)] active:scale-[0.98] transition-colors duration-150"
            >
              <span>AI ลองทรง</span>
              <svg
                className="w-4 h-4 text-[#E6C9A2] shrink-0 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2ZM19 14L20.1 16.9L23 18L20.1 19.1L19 22L17.9 19.1L15 18L17.9 16.9L19 14Z" />
              </svg>
            </Link>

            {/* Champagne Gold Gradient Primary Booking Button */}
            <Link
              href="/book"
              className="group relative overflow-hidden w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-gradient-to-r from-[#E6C9A2] via-[#D8B586] to-[#C69C67] hover:from-[#ECD3B0] hover:to-[#CFA672] text-[#1A1410] font-bold text-[13px] tracking-[0.06em] border border-[#8C6842]/45 ring-1 ring-inset ring-white/45 shadow-[0_8px_20px_rgba(140,104,66,0.28)] active:scale-[0.98] transition-colors duration-150"
            >
              <svg
                className="w-4 h-4 text-[#3A2818] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>จองคิวตัดผมทันที</span>
              <span className="transition-transform duration-150 group-hover:translate-x-1 font-extrabold">
                →
              </span>
            </Link>
          </div>

          <div className="pt-3.5 border-t border-[#261E18]/10 text-[11px] text-[#6B5847] space-y-1 px-1">
            <p className="text-[#261E18] font-semibold">{shop.shortAddress}</p>
            <p>เปิดทุกวัน · โทร {shop.phone}</p>
          </div>
        </div>
      </aside>

      {/* ================= MOBILE / TABLET TOP BAR (Light Cream #EFE3D3) ================= */}
      <header className="lg:hidden sticky top-0 z-50 bg-[#EFE3D3]/95 backdrop-blur-md border-b border-[#261E18]/10 px-4 h-16 flex items-center justify-between text-[#261E18]">
        <Link
          href="/"
          onClick={(e) =>
            handleNavClick(e, { label: "หน้าแรก", href: "/", sectionId: "hero" })
          }
          className="flex items-center gap-3 min-w-0"
        >
          <img
            src="/project-barber/hairstyles/logo.png"
            alt="Veera Barber Logo"
            className="w-9 h-9 object-contain shrink-0"
          />
          <div className="leading-tight truncate">
            <span className="block font-serif font-bold tracking-[0.18em] text-base text-[#1E1712] uppercase">
              VEERA
            </span>
            <span className="block text-[10px] tracking-[0.14em] text-[#7D6348] font-semibold uppercase">
              BARBER STUDIO · 28
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${shop.phone.replace(/-/g, "")}`}
            className="px-3 py-2 rounded-lg border border-[#261E18]/20 bg-white/50 text-[#261E18] active:bg-white/80 text-xs font-semibold"
          >
            โทรร้าน
          </a>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2.5 rounded-lg text-[#1E1712] bg-[#261E18]/10 active:scale-95 transition-transform duration-150"
            aria-label="เปิดเมนู"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Full-Width Drawer */}
        {mobileMenuOpen && (
          <>
            <div
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-16 bg-black/70 backdrop-blur-sm z-40"
            />
            <div className="absolute top-16 left-0 right-0 z-50 bg-[#EFE3D3] border-b border-[#261E18]/15 px-5 py-5 shadow-2xl flex flex-col gap-1.5 max-h-[calc(100svh-4rem)] overflow-y-auto text-[#261E18]">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`py-3.5 px-4 rounded-xl text-base font-medium flex items-center justify-between transition-colors duration-150 ${
                      isActive
                        ? "text-[#1E1712] font-semibold bg-gradient-to-r from-[#D8B78E]/75 to-[#E5C9A6]/40"
                        : "text-[#261E18] hover:bg-[#261E18]/[0.06]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-[#8C6842] text-sm">→</span>
                  </Link>
                );
              })}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 mt-2 border-t border-[#261E18]/10">
                <Link
                  href="/try"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#C9A679] bg-[#1E1712] text-[#E6C9A2] text-sm font-semibold shadow-md"
                >
                  <span>AI ลองทรง</span>
                  <svg
                    className="w-4 h-4 text-[#E6C9A2] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2ZM19 14L20.1 16.9L23 18L20.1 19.1L19 22L17.9 19.1L15 18L17.9 16.9L19 14Z" />
                  </svg>
                </Link>
                <Link
                  href="/book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gradient-to-r from-[#E6C9A2] via-[#D8B586] to-[#C69C67] text-[#1A1410] border border-[#8C6842]/45 ring-1 ring-inset ring-white/45 text-sm font-bold shadow-md"
                >
                  <span>จองคิวตัดผมทันที →</span>
                </Link>
              </div>

              <div className="pt-3 mt-2 border-t border-[#261E18]/10 text-xs text-[#6B5847] px-2 space-y-1">
                <p className="text-[#261E18] font-semibold">{shop.address}</p>
                <p>เปิดทุกวัน 08:30–21:00 น. · โทร {shop.phone}</p>
              </div>
            </div>
          </>
        )}
      </header>

      {/* ================= MOBILE STICKY BOTTOM BAR ================= */}
      {!isBookingPage && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1A1512]/95 backdrop-blur-md border-t border-[#E6C9A2]/20 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-3 shadow-[0_-10px_28px_rgba(0,0,0,0.6)]">
          <Link
            href="/try"
            className="flex-1 flex items-center justify-center gap-1.5 py-3 px-3 rounded-full border border-[#C9A679] bg-[#1E1712] text-[#E6C9A2] active:scale-95 transition-transform duration-150 text-xs sm:text-sm font-semibold"
          >
            <span>AI ลองทรง</span>
            <svg
              className="w-3.5 h-3.5 text-[#E6C9A2] shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2ZM19 14L20.1 16.9L23 18L20.1 19.1L19 22L17.9 19.1L15 18L17.9 16.9L19 14Z" />
            </svg>
          </Link>

          <Link
            href="/book"
            className="flex-[1.35] flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-gradient-to-r from-[#E6C9A2] via-[#D8B586] to-[#C69C67] text-[#1A1410] border border-[#8C6842]/45 ring-1 ring-inset ring-white/45 font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-transform duration-150"
          >
            <span>จองคิวตัดผม</span>
            <span>→</span>
          </Link>
        </div>
      )}
    </>
  );
}