import React from 'react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer
      style={{ background: 'var(--red)', borderTop: '6px solid var(--black)' }}
      className="py-16 text-black relative z-10"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 font-bold footer-grid">

          {/* Col 1: Corporate Info */}
          <div className="flex flex-col gap-4">
            <BrandLogo size="footer" />
            <span className="tag tag-black text-[11px] font-black inline-block w-fit">
              GLOBAL TECH &amp; GROWTH STUDIO
            </span>
            <p className="text-xs text-black/90 font-medium leading-relaxed">
              Engineering autonomous AI systems, custom SaaS, and enterprise mobile apps paired with high-performance international digital marketing.
            </p>
            <div className="text-[11px] font-bold text-black/80 space-y-1">
              <p>📍 Global HQ: Mumbai, India</p>
              <p>🌍 Cross-Timezone: US · UK · UAE · APAC</p>
            </div>
          </div>

          {/* Col 2: Pillar 1 - Tech Engineering */}
          <div>
            <p className="font-tech text-xl text-black mb-4">AI &amp; Tech Systems</p>
            <ul className="space-y-2 text-xs uppercase font-extrabold text-black/90">
              <li><a href="#services" className="hover:underline decoration-2">Autonomous AI Agents</a></li>
              <li><a href="#services" className="hover:underline decoration-2">Enterprise RAG Systems</a></li>
              <li><a href="#services" className="hover:underline decoration-2">Custom CRM &amp; ERP Platforms</a></li>
              <li><a href="#services" className="hover:underline decoration-2">Multi-Tenant SaaS</a></li>
              <li><a href="#services" className="hover:underline decoration-2">iOS &amp; Android Apps</a></li>
              <li><a href="#services" className="hover:underline decoration-2">DevOps &amp; Cloud (AWS/GCP)</a></li>
            </ul>
          </div>

          {/* Col 3: Pillar 2 - Growth & Marketing */}
          <div>
            <p className="font-tech text-xl text-black mb-4">Growth &amp; Marketing</p>
            <ul className="space-y-2 text-xs uppercase font-extrabold text-black/90">
              <li><a href="#services" className="hover:underline decoration-2">Paid Media (Meta &amp; Google)</a></li>
              <li><a href="#services" className="hover:underline decoration-2">Technical SEO &amp; Optimization</a></li>
              <li><a href="#services" className="hover:underline decoration-2">Celebrity Endorsements</a></li>
              <li><a href="#services" className="hover:underline decoration-2">High-Conversion Video Studio</a></li>
              <li><a href="#services" className="hover:underline decoration-2">Corporate Brand Identity</a></li>
              <li><a href="#services" className="hover:underline decoration-2">CRO &amp; Funnel Architecture</a></li>
            </ul>
          </div>

          {/* Col 4: Executive Escalation & Legal */}
          <div>
            <p className="font-tech text-xl text-black mb-4">Executive Desk</p>
            <div className="space-y-2 text-xs font-bold mb-4">
              <p className="text-black/80">Co-Founder &amp; Tech Lead:</p>
              <a
                href="mailto:rudravanshi@placingnes.com"
                className="block text-white bg-black px-3 py-2 border-2 border-black hover:bg-yellow-400 hover:text-black transition-colors"
              >
                rudravanshi@placingnes.com
              </a>
              <p className="text-[11px] text-black/80">Direct Line: +91 88 57 85 76 67</p>
            </div>

            <p className="text-[11px] font-black uppercase text-black mb-2">Connect Across Networks</p>
            <div className="flex flex-wrap gap-2 mb-4 footer-social">
              <a
                href="https://www.linkedin.com/company/placingnes/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-white text-black border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
              >
                <i className="fa-brands fa-linkedin-in text-base" />
              </a>
              <a
                href="https://www.instagram.com/placingnes?igsh=MXJ6ZXE4MnV0aXozcg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 bg-white text-black border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
              >
                <i className="fa-brands fa-instagram text-base" />
              </a>
              <a
                href="#"
                aria-label="Twitter / X"
                className="w-10 h-10 bg-white text-black border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
              >
                <i className="fa-brands fa-x-twitter text-base" />
              </a>
            </div>
          </div>

        </div>

        {/* Global Security & Copyright Bar */}
        <div className="mt-12 pt-6 border-t-3 border-black flex flex-col md:flex-row justify-between items-center font-bold text-xs uppercase gap-4">
          <div className="flex flex-wrap items-center gap-4 text-black/90">
            <p>© 2026 Placingnes Business Solutions Pvt. Ltd. All rights reserved.</p>
            <span className="hidden md:inline">|</span>
            <span className="text-[11px]">🛡️ 100% IP Transfer &amp; Strict NDA Guaranteed</span>
          </div>
          <div className="flex gap-5 text-black">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Security Whitepaper</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
