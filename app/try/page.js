"use client";

import React, { useState } from "react";
import Link from "next/link";
import AiBarberStudio from "@/components/AiBarberStudio";

const steps = [
  {
    step: "01",
    tag: "UPLOAD / CAMERA",
    title: "ถ่ายรูปหรืออัปโหลดใบหน้าตรง",
    description:
      "เปิดกล้องถ่ายรูปหน้าตรงหรือเลือกรูปที่เห็นโครงหน้าชัดเจน ไม่สวมแว่นตาหรือหมวก",
    icon: (
      <svg
        className="w-5 h-5 text-[#E6C9A2]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    step: "02",
    tag: "FACE ANALYSIS",
    title: "AI วิเคราะห์โครงหน้า & แนะนำทรง",
    description:
      "ระบบสแกนสัดส่วนรูปหน้า (รูปไข่, รูปเพชร, หน้ากลม ฯลฯ) พร้อมคัดทรงผมชายที่เข้ากับคุณที่สุด",
    icon: (
      <svg
        className="w-5 h-5 text-[#E6C9A2]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
        />
      </svg>
    ),
  },
  {
    step: "03",
    tag: "VIRTUAL TRY-ON",
    title: "จำลองทรงผมจริงก่อนตัด",
    description:
      "เลือกทรงผมสไตล์เอเชียที่ชอบแล้วกดสร้างภาพ ระบบจะจำลองทรงผมใหม่ลงบนใบหน้าของคุณทันที",
    icon: (
      <svg
        className="w-5 h-5 text-[#E6C9A2]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2ZM19 14L20.1 16.9L23 18L20.1 19.1L19 22L17.9 19.1L15 18L17.9 16.9L19 14Z" />
      </svg>
    ),
  },
];

export default function TryPage() {
  const [started, setStarted] = useState(false);

  return (
    <div className="relative min-h-[calc(100svh-4rem)] lg:min-h-screen flex flex-col justify-center bg-[#1A1512] text-[#F7F1E8] px-4 sm:px-8 lg:px-12 py-10 sm:py-16 overflow-hidden">
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-[#E6C9A2]/[0.07] blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {!started ? (
          <div className="rounded-[26px] sm:rounded-[32px] border border-[#E6C9A2]/20 bg-[#211A16]/90 backdrop-blur-md p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            {/* Header Section */}
            <header className="mb-9 sm:mb-12 text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#E6C9A2]/30 bg-[#1A1512]/80 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E6C9A2]" />
                <span className="font-mono text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#E6C9A2]">
                  VEERA BARBER · AI STUDIO
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#F7F1E8] leading-[1.12]">
                AI <span className="text-[#E6C9A2]">ลองทรง</span>
              </h1>

              <p className="mt-3.5 text-xs sm:text-base text-[#EFE3D3]/75 leading-relaxed max-w-xl mx-auto">
                สแกนโครงหน้าและจำลองทรงผมชายสไตล์เอเชียบนใบหน้าจริงของคุณ
                ช่วยให้ตัดสินใจได้มั่นใจก่อนเดินเข้าร้าน
              </p>

              {/* Feature Pills */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs text-[#EFE3D3]/80">
                <span className="px-3 py-1 rounded-full bg-[#2A221C] border border-[#E6C9A2]/15">
                  ✦ วิเคราะห์โครงหน้าอัตโนมัติ
                </span>
                <span className="px-3 py-1 rounded-full bg-[#2A221C] border border-[#E6C9A2]/15">
                  ✦ ทรงผมยอดฮิตสไตล์เอเชีย
                </span>
                <span className="px-3 py-1 rounded-full bg-[#2A221C] border border-[#E6C9A2]/15">
                  ✦ เห็นภาพจริงก่อนตัด
                </span>
              </div>
            </header>

            {/* 3 Steps Editorial Cards */}
            <section
              aria-label="3 ขั้นตอนในการใช้ AI ลองทรง"
              className="w-full mb-9 sm:mb-11"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {steps.map((item) => (
                  <div
                    key={item.step}
                    className="group relative overflow-hidden rounded-2xl border border-[#E6C9A2]/15 hover:border-[#E6C9A2]/45 bg-[#261E19] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-lg"
                  >
                    {/* Watermark Step Number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -bottom-4 font-serif text-7xl sm:text-8xl font-bold text-[#E6C9A2]/[0.05] group-hover:text-[#E6C9A2]/[0.09] transition-colors select-none"
                    >
                      {item.step}
                    </span>

                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-xl bg-[#1A1512] border border-[#E6C9A2]/25 flex items-center justify-center shadow-inner">
                          {item.icon}
                        </div>
                        <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E6C9A2]/80">
                          STEP {item.step}
                        </span>
                      </div>

                      <h2 className="text-base sm:text-lg font-semibold text-[#F7F1E8] mb-2 leading-snug">
                        {item.title}
                      </h2>

                      <p className="text-xs sm:text-sm leading-relaxed text-[#EFE3D3]/65">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pro Tip Strip */}
            <div className="mb-8 max-w-2xl mx-auto rounded-2xl bg-[#EFE3D3] text-[#1E1712] px-4 py-3 sm:px-5 sm:py-3.5 border border-[#E6C9A2] flex items-center gap-3 shadow-md">
              <span className="w-7 h-7 rounded-full bg-[#1E1712] text-[#E6C9A2] flex items-center justify-center text-xs font-bold shrink-0">
                i
              </span>
              <p className="text-xs sm:text-[13px] font-medium leading-snug">
                <span className="font-bold">คำแนะนำ:</span>{" "}
                ใช้รูปถ่ายหน้าตรงในที่มีแสงสว่างเพียงพอ และเปิดหน้าผากเล็กน้อยจะช่วยให้ AI จำลองทรงผมได้เนียนที่สุด
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-lg mx-auto">
              <button
                onClick={() => setStarted(true)}
                className="group w-full sm:flex-[1.4] py-3.5 px-7 rounded-full bg-gradient-to-r from-[#E6C9A2] via-[#D8B586] to-[#C69C67] hover:from-[#ECD3B0] hover:to-[#CFA672] text-[#1A1410] font-bold text-xs sm:text-sm tracking-wide border border-[#8C6842]/45 ring-1 ring-inset ring-white/45 shadow-[0_8px_22px_rgba(140,104,66,0.3)] active:scale-[0.98] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>เริ่มลองทรงด้วย AI</span>
                <svg
                  className="w-4 h-4 text-[#1A1410] shrink-0 transition-transform duration-300 group-hover:rotate-12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2ZM19 14L20.1 16.9L23 18L20.1 19.1L19 22L17.9 19.1L15 18L17.9 16.9L19 14Z" />
                </svg>
              </button>

              <Link
                href="/book"
                className="w-full sm:flex-1 py-3.5 px-7 rounded-full border border-[#E6C9A2]/35 bg-[#1A1512]/80 hover:bg-[#261E19] hover:border-[#E6C9A2] text-[#EFE3D3] hover:text-[#E6C9A2] text-xs sm:text-sm font-semibold text-center transition-all"
              >
                จองคิวตัดผมเลย
              </Link>
            </div>
          </div>
        ) : (
          /* Studio Component */
          <div className="w-full">
            <div className="mb-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStarted(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E6C9A2]/25 bg-[#241D18] hover:border-[#E6C9A2]/60 text-xs sm:text-sm text-[#EFE3D3] transition-colors cursor-pointer"
              >
                <span>←</span>
                <span>กลับไปดูวิธีใช้งาน</span>
              </button>

              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#E6C9A2]">
                AI ลองทรง · STUDIO
              </span>
            </div>

            <AiBarberStudio />
          </div>
        )}
      </div>
    </div>
  );
}