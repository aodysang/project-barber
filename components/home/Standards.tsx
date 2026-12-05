import Image from "next/image";

const steps = [
  {
    num: "01",
    title: "เข้าใจทรงก่อนเริ่มตัด",
    desc: "พูดคุยและออกแบบทรงผมที่เหมาะกับรูปหน้าและบุคลิกของคุณก่อนเริ่มลงมือ เพื่อผลลัพธ์ที่ตรงใจที่สุด",
  },
  {
    num: "02",
    title: "ใส่ใจทุกรายละเอียด",
    desc: "เก็บทุกมุม ทุกเส้น ด้วยความประณีตไม่เร่งรีบ ทั้งไทม์ไลน์ ไซด์เบิร์น และกรอบผมที่เนี้ยบสมบูรณ์",
  },
  {
    num: "03",
    title: "มอบความมั่นใจก่อนออกจากร้าน",
    desc: "เพราะทรงผมที่ดีช่วยเพิ่มความมั่นใจ เราจึงพิถีพิถันทุกขั้นตอน จนกว่าคุณจะพอใจ 100%",
  },
];

export default function Standards() {
  return (
    <div id="standards" className="scroll-mt-16 lg:scroll-mt-20 p-2.5 sm:p-4 bg-[#1A1512]">
      {/* Full-width image band */}
      <section className="relative rounded-[22px] sm:rounded-[28px] overflow-hidden py-14 sm:py-20 md:py-28 px-5 sm:px-10 border border-[#E6C9A2]/15">
        {/* Section background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/project-barber/images/hero-barber.jpg"
            alt="มาตรฐานการบริการ"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="image-treatment" />
          <div className="absolute inset-0 bg-[#1A1512]/80 pointer-events-none" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1200px] mx-auto w-full">
          <div className="mb-8 md:mb-12 text-left">
            <p className="eyebrow font-mono text-xs sm:text-sm text-[#E6C9A2] mb-1.5">
              Quality Standards
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.15] text-[#F7F1E8]">
              มาตรฐานการบริการ
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-[#241D18]/85 backdrop-blur-md border border-[#E6C9A2]/20 rounded-[18px] sm:rounded-[20px] p-6 sm:p-8 min-h-[200px] md:min-h-[280px] flex flex-col justify-between"
              >
                <span className="font-mono text-5xl sm:text-6xl md:text-8xl font-black text-[#E6C9A2]/20 leading-none select-none tracking-tighter">
                  {step.num}
                </span>

                <div className="mt-auto pt-5 md:pt-8">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#F7F1E8] mb-2 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EFE3D3]/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}