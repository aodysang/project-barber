"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";

const categories = [
  "ทั้งหมด",
  "ยอดนิยม",
  "เด็กและเยาวชน",
  "ดูแลเส้นผม",
  "กรูมมิ่ง",
  "ดูแลผ่อนคลาย",
  "ทำสีผม",
];

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");

  const filteredServices =
    selectedCategory === "ทั้งหมด"
      ? services
      : selectedCategory === "ยอดนิยม"
      ? services.filter((s) => s.popular || s.category === "ยอดนิยม")
      : services.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="services"
      className="scroll-mt-16 lg:scroll-mt-20 bg-[#1A1512] text-[#F7F1E8] py-16 md:py-28 overflow-hidden border-t border-[#E6C9A2]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 md:mb-12">
          <div className="text-left">
            <p className="eyebrow font-mono text-xs sm:text-sm text-[#E6C9A2] mb-1.5">
              Services &amp; Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.15] text-[#F7F1E8]">
              บริการของเรา
            </h2>
          </div>

          {/* Category filter pill chips */}
          <div className="flex md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-1 md:pb-0 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-4 py-2 md:py-1.5 text-xs sm:text-[13px] font-medium rounded-full transition-colors cursor-pointer active:scale-95 ${
                    isSelected
                      ? "bg-[#E6C9A2] text-[#1A1512] font-semibold border border-[#E6C9A2]"
                      : "bg-[#241D18] text-[#EFE3D3]/80 border border-[#E6C9A2]/20 hover:border-[#E6C9A2]/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredServices.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl overflow-hidden border border-[#E6C9A2]/15 bg-[#241D18] transition-colors duration-200 hover:border-[#E6C9A2]/45 flex flex-col shadow-lg"
            >
              {/* Photo on top */}
              <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#140F0C]">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                {s.popular && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#EFE3D3] text-[#1A1512] text-[11px] font-bold tracking-wide shadow-sm">
                    ยอดนิยม
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-semibold text-[#F7F1E8]">
                    {s.name}
                  </h3>
                  <span className="text-base sm:text-lg font-bold text-[#E6C9A2] tabular-nums shrink-0">
                    {s.price} ฿
                  </span>
                </div>
                <p className="font-mono text-xs text-[#EFE3D3]/55 mt-1">
                  {s.duration} นาที
                </p>
                <p className="text-xs sm:text-sm text-[#EFE3D3]/75 line-clamp-2 mt-2 leading-relaxed">
                  {s.description}
                </p>
                <div className="mt-4 pt-2 mt-auto">
                  <Link
                    href={`/book?service=${s.id}`}
                    className="w-full rounded-full bg-[#E6C9A2] text-[#1A1512] hover:bg-[#F2DCBC] active:scale-[0.98] text-xs sm:text-sm font-bold py-3 sm:py-2.5 text-center flex items-center justify-center transition-all shadow-sm"
                  >
                    จองคิวบริการนี้
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact two-column price list under the grid */}
        <div className="mt-14 md:mt-20 pt-10 md:pt-12 border-t border-[#E6C9A2]/15">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end justify-between gap-4 mb-6 md:mb-8">
              <div>
                <p className="eyebrow font-mono text-xs text-[#E6C9A2] mb-1">
                  Price Overview
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-[#F7F1E8]">
                  ราคาบริการทั้งหมด
                </h3>
              </div>
              <Link
                href="/book"
                className="text-xs sm:text-sm font-semibold text-[#E6C9A2] hover:text-white underline underline-offset-4 shrink-0"
              >
                จองคิวตอนนี้
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="flex items-baseline justify-between gap-3 text-sm"
                >
                  <span className="text-[#EFE3D3]/85 font-medium">{s.name}</span>
                  <div className="flex-1 border-b border-dotted border-[#E6C9A2]/25 mx-1 mb-1" />
                  <span className="text-[#E6C9A2] font-semibold tabular-nums shrink-0">
                    {s.price} ฿
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}