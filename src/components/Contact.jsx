import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="relative py-16 sm:py-24 bg-[#FAFAFA] border-t-3 border-black">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="tag tag-red mb-3">
            Direct Executive Desk
          </span>
          <h2 className="font-tech text-3xl sm:text-5xl md:text-6xl text-black tracking-tight leading-none mt-2">
            LET&apos;S ARCHITECT &amp; SCALE{' '}
            <span className="bg-yellow-300 px-2 py-0.5 border-2 border-black inline-block mt-1 sm:mt-0">
              YOUR VISION
            </span>
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed">
            Reach our leadership team directly via email, phone, or WhatsApp. We respond within 2 hours with clear scoping and strict NDA protection.
          </p>
        </div>

        {/* 3 Executive Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* 1. Direct Inquiries (Email) */}
          <div className="panel bg-white p-6 sm:p-7 border-3 border-black shadow-[6px_6px_0_#080808] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-yellow-400 text-black border-3 border-black flex items-center justify-center text-xl sm:text-2xl shadow-[3px_3px_0_#080808] shrink-0">
                  <i className="fa-solid fa-envelope" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-500 px-2.5 py-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  2h Response SLA
                </span>
              </div>

              <span className="text-[11px] font-black uppercase tracking-widest text-gray-500 block mb-1">
                Direct Inquiries
              </span>
              <h3 className="font-tech text-2xl text-black leading-tight mb-2">
                Executive Email Desk
              </h3>
              <p className="font-extrabold text-sm sm:text-base text-red-600 break-all mb-3">
                rudravanshi@placingnes.com
              </p>
              <p className="text-xs text-gray-700 font-semibold leading-relaxed">
                Send your project requirements, RFP, or mutual NDA request directly to our Co-Founder &amp; Technology Director.
              </p>
            </div>

            <div className="pt-5 mt-6 border-t-2 border-dashed border-gray-200">
              <a
                href="mailto:rudravanshi@placingnes.com?subject=Project%20Inquiry%20-%20Placingnes"
                className="btn btn-yellow w-full text-xs py-3 px-4"
              >
                <i className="fa-solid fa-paper-plane" />
                <span>Send Email Now</span>
              </a>
            </div>
          </div>

          {/* 2. Direct Phone & WhatsApp */}
          <div className="panel bg-white p-6 sm:p-7 border-3 border-black shadow-[6px_6px_0_#E21818] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600 text-white border-3 border-black flex items-center justify-center text-xl sm:text-2xl shadow-[3px_3px_0_#080808] shrink-0">
                  <i className="fa-solid fa-phone" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-black text-white px-2.5 py-1">
                  24/7 Global Desk
                </span>
              </div>

              <span className="text-[11px] font-black uppercase tracking-widest text-gray-500 block mb-1">
                Direct Phone / WhatsApp
              </span>
              <h3 className="font-tech text-2xl text-black leading-tight mb-2">
                Direct Line &amp; Escalation
              </h3>
              <p className="font-extrabold text-base sm:text-lg text-black tracking-wide mb-3">
                +91 88 57 85 76 67
              </p>
              <p className="text-xs text-gray-700 font-semibold leading-relaxed">
                Connect instantly by phone or WhatsApp for urgent technical consultations, sprint scoping, or growth audits.
              </p>
            </div>

            <div className="pt-5 mt-6 border-t-2 border-dashed border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href="tel:+918857857667"
                className="btn btn-red w-full text-xs py-3 px-3"
              >
                <i className="fa-solid fa-phone" />
                <span>Call Now</span>
              </a>
              <a
                href="https://wa.me/918857857667?text=Hi%20Placingnes%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full text-xs py-3 px-3 bg-[#25D366] text-black shadow-[4px_4px_0_#080808] hover:translate-y-[-2px]"
              >
                <i className="fa-brands fa-whatsapp text-sm" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 3. Global Headquarters */}
          <div className="panel bg-white text-black p-6 sm:p-7 border-3 border-black shadow-[6px_6px_0_#FFD700] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black text-yellow-400 border-3 border-black flex items-center justify-center text-xl sm:text-2xl shadow-[3px_3px_0_#E21818] shrink-0">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-yellow-300 text-black px-2.5 py-1 border border-black">
                  US · UK · UAE · APAC
                </span>
              </div>

              <span className="text-[11px] font-black uppercase tracking-widest text-gray-500 block mb-1">
                Global Headquarters
              </span>
              <h3 className="font-tech text-2xl text-black leading-tight mb-2">
                Mumbai, India
              </h3>
              <p className="font-extrabold text-sm sm:text-base text-black mb-3">
                Serving US, UK, UAE &amp; APAC
              </p>
              <p className="text-xs text-black font-semibold leading-relaxed">
                Operating globally with synchronous daily overlap across North America, Europe, the Middle East, and Asia-Pacific.
              </p>
            </div>

            <div className="pt-5 mt-6 border-t-2 border-dashed border-gray-200 flex items-center justify-between gap-2 text-[11px] font-bold text-black">
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-shield-halved text-red-600" />
                <span>100% NDA &amp; IP Protected</span>
              </span>
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-500 px-2 py-0.5 text-[10px] font-black uppercase">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
