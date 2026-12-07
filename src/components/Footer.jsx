import React, { useState, useEffect } from 'react';
import BrandLogo from './BrandLogo';

const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    tag: 'DATA GOVERNANCE',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit an inquiry via our website, we collect only the contact and project details you voluntarily provide (such as name, work email, company, phone number, and project scope).'
      },
      {
        heading: 'How We Use Your Data',
        body: 'Your information is used strictly to evaluate your project requirements, prepare technical proposals, execute mutual NDAs, and communicate with you regarding Placingnes services. We never sell or rent client data to third parties.'
      },
      {
        heading: 'Data Deletion & Contact',
        body: 'You may request access, correction, or deletion of your inquiry records at any time by emailing rudravanshi@placingnes.com.'
      }
    ]
  },
  terms: {
    title: 'Terms of Service',
    tag: 'ENGAGEMENT TERMS',
    sections: [
      {
        heading: 'Scope & Statements of Work',
        body: 'All engineering, AI, SaaS, and performance marketing engagements are governed by a mutually signed Master Services Agreement (MSA) and milestone-based Statement of Work (SOW).'
      },
      {
        heading: '100% Client IP Ownership',
        body: 'Upon milestone settlement, all custom source code, AI workflows, documentation, and creative deliverables created specifically for your engagement transfer 100% to your organization.'
      },
      {
        heading: 'Confidentiality',
        body: 'All strategic discussions, architectural assessments, and shared materials are treated as strictly confidential, with bilateral NDAs executed prior to technical discovery.'
      }
    ]
  },
  security: {
    title: 'Security Overview',
    tag: 'ENTERPRISE SECURITY',
    sections: [
      {
        heading: 'Zero-Trust Access & Encryption',
        body: 'We enforce TLS 1.3 encryption in transit, least-privilege IAM access controls, secrets isolation via environment vaults, and strict repository governance across GitHub and cloud infrastructure.'
      },
      {
        heading: 'AI & Data Isolation',
        body: 'Enterprise RAG and autonomous AI systems are architected with tenant-isolated vector indexes and private API endpoints so proprietary client knowledge never trains public models.'
      },
      {
        heading: 'Compliance Alignment',
        body: 'Engineering workflows and deployment pipelines are designed in alignment with GDPR and SOC-2 security best practices.'
      }
    ]
  }
};

export default function Footer() {
  const [activeDoc, setActiveDoc] = useState(null);

  useEffect(() => {
    if (!activeDoc) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDoc]);

  const currentDoc = activeDoc ? LEGAL_DOCS[activeDoc] : null;
  return (
    <footer
      className="py-12 md:py-16 text-white relative z-10 bg-black border-t-4 border-red-600"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">

        <div className="grid gap-6 md:gap-8 lg:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 font-bold">

          {/* Col 1: Corporate Info */}
          <div className="flex flex-col gap-3">
            <div className="mb-1">
              <BrandLogo size="footer" />
            </div>
            <span className="tag tag-black text-[10px] sm:text-[11px] font-black inline-block w-fit">
              GLOBAL TECH &amp; GROWTH STUDIO
            </span>
            <p className="text-[11px] sm:text-xs text-white/80 font-medium leading-relaxed max-w-xs">
              Engineering autonomous AI systems, custom SaaS, and enterprise mobile apps paired with high-performance international digital marketing.
            </p>
            <div className="text-[10px] sm:text-[11px] font-bold text-white/70 space-y-1">
              <p>📍 Global HQ: Mumbai, India</p>
              <p>🌍 US · UK · UAE · APAC</p>
            </div>
          </div>

          {/* Col 2: Pillar 1 - Tech Engineering */}
          <div className="break-words">
            <p className="font-tech text-base sm:text-lg text-white mb-3">AI &amp; Tech Systems</p>
            <ul className="space-y-1.5 text-[10px] sm:text-[11px] uppercase font-extrabold text-white/80">
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Autonomous AI Agents</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Enterprise RAG Systems</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Custom CRM &amp; ERP</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Multi-Tenant SaaS</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">iOS &amp; Android Apps</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">DevOps &amp; Cloud</a></li>
            </ul>
          </div>

          {/* Col 3: Pillar 2 - Growth & Marketing */}
          <div className="break-words">
            <p className="font-tech text-base sm:text-lg text-white mb-3">Growth &amp; Marketing</p>
            <ul className="space-y-1.5 text-[10px] sm:text-[11px] uppercase font-extrabold text-white/80">
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Paid Media</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Technical SEO</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Celebrity Endorsements</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Video Production</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">Brand Identity</a></li>
              <li><a href="#services" className="hover:text-red-500 hover:underline decoration-2 inline-block transition-colors">CRO &amp; Funnels</a></li>
            </ul>
          </div>

          {/* Col 4: Executive Escalation & Legal */}
          <div className="break-words">
            <p className="font-tech text-base sm:text-lg text-white mb-3">Executive Desk</p>
            <div className="space-y-2 text-xs font-bold mb-4">
              <p className="text-white/70 text-[11px]">Co-Founder &amp; Tech Lead:</p>
              <a
                href="mailto:rudravanshi@placingnes.com"
                className="block text-black bg-white px-2.5 py-2 border-2 border-white hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors break-all text-[11px]"
              >
                rudravanshi@placingnes.com
              </a>
              <a 
                href="tel:+918857857667"
                className="block text-[10px] sm:text-[11px] text-white/70 hover:text-white hover:underline transition-colors"
              >
                📞 +91 88 57 85 76 67
              </a>
            </div>

            <p className="text-[10px] font-black uppercase text-white/70 mb-2">Connect</p>
            <div className="flex flex-wrap gap-2 footer-social">
              <a
                href="https://www.linkedin.com/company/placingnes/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 bg-white text-black border-2 border-white flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
              >
                <i className="fa-brands fa-linkedin-in text-sm" />
              </a>
              <a
                href="https://www.instagram.com/placingnes?igsh=MXJ6ZXE4MnV0aXozcg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 bg-white text-black border-2 border-white flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
              >
                <i className="fa-brands fa-instagram text-sm" />
              </a>
              <a
                href="https://wa.me/918857857667"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 bg-white text-black border-2 border-white flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
              >
                <i className="fa-brands fa-whatsapp text-sm" />
              </a>
            </div>
          </div>

        </div>

        {/* Global Security & Copyright Bar */}
        <div className="mt-10 sm:mt-12 pt-5 sm:pt-6 border-t-2 border-white/20 flex flex-col md:flex-row justify-between items-center font-bold text-[10px] sm:text-xs uppercase gap-3 sm:gap-4 text-center md:text-left">
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-4 text-white/70">
            <p className="text-[10px] sm:text-xs">© 2026 Placingnes Business Solutions Pvt. Ltd.</p>
            <span className="hidden sm:inline">|</span>
            <span className="text-[9px] sm:text-[11px]">🛡️ 100% IP Transfer &amp; Strict NDA Guaranteed</span>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-3 sm:gap-4 md:gap-5 text-white/80 text-[10px] sm:text-xs">
            <button
              type="button"
              onClick={() => setActiveDoc('privacy')}
              className="hover:text-red-500 hover:underline uppercase font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('terms')}
              className="hover:text-red-500 hover:underline uppercase font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('security')}
              className="hover:text-red-500 hover:underline uppercase font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              Security Overview
            </button>
          </div>
        </div>

      </div>

      {/* In-Page Legal / Security Modal */}
      {currentDoc && (
        <div
          className="fixed inset-0 z-[140] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="panel-static bg-white text-black w-full max-w-xl max-h-[85vh] overflow-y-auto p-5 sm:p-6 md:p-8 border-3 border-black shadow-[8px_8px_0_#FFD700]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b-2 border-black">
              <div>
                <span className="tag tag-black text-[9px] sm:text-[10px] mb-1.5">{currentDoc.tag}</span>
                <h3 id="legal-modal-title" className="font-tech text-xl sm:text-2xl md:text-3xl text-black leading-none">
                  {currentDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close modal"
                className="w-8 h-8 sm:w-9 sm:h-9 border-2 border-black bg-white hover:bg-yellow-300 flex items-center justify-center font-black cursor-pointer shrink-0"
              >
                <i className="fa-solid fa-xmark text-sm sm:text-base" />
              </button>
            </div>

            <div className="space-y-3 sm:space-y-4 mt-4 sm:mt-5">
              {currentDoc.sections.map((sec, idx) => (
                <div key={idx} className="bg-gray-50 p-3 sm:p-4 border-2 border-black">
                  <p className="font-tech text-xs sm:text-sm text-red-600 mb-1">{sec.heading}</p>
                  <p className="text-[11px] sm:text-xs font-semibold text-gray-800 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 sm:mt-6 pt-3 sm:pt-4 border-t-2 border-black flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] sm:text-[11px] font-bold text-gray-600">
              <span className="text-center sm:text-left">Placingnes Business Solutions Pvt. Ltd.</span>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="btn btn-black text-xs py-2 px-5 cursor-pointer w-full sm:w-auto"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
