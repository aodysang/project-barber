import Link from "next/link";

export default function AiBanner() {
  return (
    <section className="bg-[#1A1512] py-8 sm:py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Warm Light Cream accent card */}
        <div className="rounded-[22px] sm:rounded-[28px] bg-[#EFE3D3] text-[#1E1712] p-6 sm:p-10 md:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-8 shadow-2xl border border-[#E6C9A2]">
          {/* Text left */}
          <div className="max-w-xl text-left">
            <span className="inline-block font-mono text-[11px] sm:text-xs tracking-[0.18em] text-[#8C6842] font-bold uppercase mb-1.5">
              AI Face &amp; Hairstyle Studio
            </span>
            <h3 className="text-[#1A1512] font-bold text-xl sm:text-2xl md:text-3xl leading-snug">
              ยังไม่รู้ว่าจะตัดทรงไหนดี?
            </h3>
            <p className="text-[#544437] text-xs sm:text-sm mt-2 leading-relaxed">
              ถ่ายรูปหรืออัปโหลดภาพ ให้ AI วิเคราะห์โครงหน้าและจำลองทรงผมสไตล์เอเชียที่เข้ากับคุณได้ฟรี!
            </p>
          </div>

          {/* CTA link on the right */}
          <Link
            href="/try"
            className="w-full sm:w-auto shrink-0 bg-[#241C16] text-[#F5EBDD] hover:bg-[#140F0C] text-sm font-bold px-7 py-3.5 rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-lg"
          >
            <svg
              className="w-4 h-4 shrink-0 text-[#E6C9A2]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
            <span>ลองทรงผมด้วย AI</span>
          </Link>
        </div>
      </div>
    </section>
  );
}