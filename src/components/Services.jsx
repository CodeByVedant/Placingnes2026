import React, { useState, useEffect } from 'react';

const titleToId = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const SERVICE_TO_CONTACT_OPTION = {
  'autonomous-ai-agents': 'Autonomous AI Agents & RAG Systems',
  'enterprise-rag-systems': 'Autonomous AI Agents & RAG Systems',
  'custom-crm-architectures': 'CRM & ERP Enterprise Architecture',
  'enterprise-erp-systems': 'CRM & ERP Enterprise Architecture',
  'custom-saas-platforms': 'Custom SaaS Platform Development',
  'ios-android-applications': 'Mobile App Development (iOS & Android)',
  'devops-cloud-architecture': 'Cloud Infrastructure & DevOps (AWS/GCP)',
  'full-stack-web-engineering': 'Full-Stack Web Engineering',
  'paid-media-meta-google-ads': 'Performance Paid Media (Meta & Google Ads)',
  'webspace-optimization-seo': 'Technical SEO & Organic Dominance',
  'celebrity-influencer-alliances': 'Celebrity & Influencer Endorsements',
  'high-conversion-video-ads': 'Brand, Video & Social Growth Studio',
  'brand-identity-positioning': 'Brand, Video & Social Growth Studio',
  'social-media-dominance': 'Brand, Video & Social Growth Studio',
  'global-event-management': 'Full-Service Tech + Marketing Pod',
  'funnel-optimization-cro': 'Performance Paid Media (Meta & Google Ads)'
};

export default function Services({ onSelectService }) {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (!selectedService) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService]);

  const openQuickView = async (srv) => {
    const id = titleToId(srv.title);
    setSelectedService({
      ...srv,
      id,
      fullDesc: srv.desc,
      metrics: [],
      technologies: [],
      useCases: []
    });

    try {
      const { getServiceById } = await import('../data/servicesData');
      const detail = getServiceById(id);
      if (detail) {
        setSelectedService((prev) =>
          prev && prev.id === id
            ? {
                ...prev,
                fullDesc: detail.fullDesc || prev.desc,
                metrics: detail.metrics || [],
                technologies: detail.technologies || [],
                useCases: detail.useCases || []
              }
            : prev
        );
      }
    } catch {
      // Keep base summary if chunk load fails
    }
  };

  const handleRequestService = () => {
    if (!selectedService) return;
    const mapped =
      SERVICE_TO_CONTACT_OPTION[selectedService.id] || 'Full-Service Tech + Marketing Pod';
    setSelectedService(null);
    if (onSelectService) {
      onSelectService(mapped);
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const techServices = [
    {
      vol: 'VOL.1',
      badge: 'AI CORE',
      icon: 'fa-solid fa-robot',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Autonomous AI Agents',
      desc: 'Multi-step autonomous AI agents integrating with your internal APIs, databases, and CRMs. Capable of qualifying enterprise leads, processing documentation, and automating complex workflows 24/7.',
      deliverables: ['Custom Tool-Calling Agents', 'LangChain / LlamaIndex Integration', 'Human-in-the-Loop Safeguards']
    },
    {
      vol: 'VOL.2',
      badge: 'ENTERPRISE AI',
      icon: 'fa-solid fa-brain',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Enterprise RAG Systems',
      desc: 'Retrieval-Augmented Generation (RAG) querying your proprietary company knowledge bases. Built with vector databases (Pinecone, Qdrant, pgvector) for sub-100ms answers with zero hallucinations.',
      deliverables: ['Hybrid Vector Search', 'Document Ingestion Pipelines', 'SOC-2 Data Security Controls']
    },
    {
      vol: 'VOL.3',
      badge: 'SALES ENGINE',
      icon: 'fa-solid fa-address-book',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'Custom CRM Architectures',
      desc: 'End-to-end CRM solutions, custom automated pipelines, and integrations with Salesforce, HubSpot, and Zoho. Designed to track customer lifetime value and convert enterprise leads into closed-won contracts.',
      deliverables: ['Lead Routing Automations', 'Custom Dashboards & Analytics', 'Bi-Directional ERP Sync']
    },
    {
      vol: 'VOL.4',
      badge: 'OPS ARCHITECTURE',
      icon: 'fa-solid fa-network-wired',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Enterprise ERP Systems',
      desc: 'Mission-critical Enterprise Resource Planning platforms unifying finance, supply chain, inventory, HR, and operations into a real-time command dashboard tailored to your business rules.',
      deliverables: ['Real-Time Inventory & Finance Sync', 'Role-Based Access Control (RBAC)', 'Audit Logging & Compliance']
    },
    {
      vol: 'VOL.5',
      badge: 'SCALABLE CLOUD',
      icon: 'fa-solid fa-cloud',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Custom SaaS Platforms',
      desc: 'End-to-end multi-tenant SaaS development from initial architecture to scale. Includes automated Stripe/billing subscriptions, tenant isolation, microservices, and slick client portals.',
      deliverables: ['Multi-Tenant Database Design', 'Stripe Billing & Subscriptions', 'REST & GraphQL APIs']
    },
    {
      vol: 'VOL.6',
      badge: 'MOBILE DEV',
      icon: 'fa-solid fa-mobile-screen-button',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'iOS & Android Applications',
      desc: 'Silky-smooth native and cross-platform (Flutter & React Native) mobile applications engineered for fast performance, offline data sync, push notifications, and App Store dominance.',
      deliverables: ['Native iOS (Swift) & Android (Kotlin)', 'Cross-Platform React Native / Flutter', 'App Store / Play Store Approval']
    },
    {
      vol: 'VOL.7',
      badge: 'INFRASTRUCTURE',
      icon: 'fa-solid fa-server',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'DevOps & Cloud Architecture',
      desc: 'Production cloud architecture on AWS, Google Cloud, and Azure. Containerization with Docker & Kubernetes, zero-downtime CI/CD automation, and 99.99% high-availability guarantees.',
      deliverables: ['Kubernetes & Docker Clusters', 'Terraform Infrastructure as Code', 'Automated Disaster Recovery & Backups']
    },
    {
      vol: 'VOL.8',
      badge: 'WEB PLATFORMS',
      icon: 'fa-solid fa-code',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Full-Stack Web Engineering',
      desc: 'Lightning-fast web applications built on Next.js, React, Node.js, and TypeScript. Engineered for Core Web Vitals, enterprise scalability, and maximum user engagement.',
      deliverables: ['Next.js SSR & Server Components', 'Headless CMS Architecture', 'Enterprise SEO & Speed Optimization']
    }
  ];

  const growthServices = [
    {
      vol: 'VOL.9',
      badge: 'PERFORMANCE',
      icon: 'fa-solid fa-bullhorn',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Paid Media (Meta & Google Ads)',
      desc: 'Performance marketing across Meta, Google Search, YouTube, TikTok, and LinkedIn. A/B tested copy, creative, and bidding models that consistently generate 3x to 5x verified ROAS.',
      deliverables: ['Omnichannel Prospecting & Retargeting', 'Custom Conversions API Setup', 'Weekly Attribution Reports']
    },
    {
      vol: 'VOL.10',
      badge: 'SEO MASTERY',
      icon: 'fa-solid fa-magnifying-glass-chart',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Webspace Optimization & SEO',
      desc: 'Technical SEO audits, semantic search optimization, backlink strategies, and programmatic topic clusters designed to dominate global organic rankings on Google search.',
      deliverables: ['Schema & Semantic Topic Clusters', 'Technical Performance Tuning', 'International Multi-Region SEO']
    },
    {
      vol: 'VOL.11',
      badge: 'STAR POWER',
      icon: 'fa-solid fa-crown',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'Celebrity & Influencer Alliances',
      desc: 'High-profile celebrity endorsements and vetted tier-1 creator alignments. We negotiate, contract, and execute activations that put your brand in front of millions of qualified buyers.',
      deliverables: ['Tier-1 Celebrity Endorsements', 'Creator Performance Contracts', 'Cross-Platform Amplification']
    },
    {
      vol: 'VOL.12',
      badge: 'CINEMATIC STUDIO',
      icon: 'fa-solid fa-film',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'High-Conversion Video & Ads',
      desc: 'Cinema-grade video commercials, 3D product animations, and short-form Reels crafted to stop the scroll and turn viewers into immediate buyers.',
      deliverables: ['Commercial Directing & Filming', '3D Motion Graphics & CGI', 'Direct-Response UGC Frameworks']
    },
    {
      vol: 'VOL.13',
      badge: 'BRAND ARCHITECTURE',
      icon: 'fa-solid fa-palette',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Brand Identity & Positioning',
      desc: 'Uncompromising corporate identity systems, typographic hierarchies, color science, and comprehensive design tokens that establish category leadership globally.',
      deliverables: ['Corporate Visual Identity Guidelines', 'Digital Design Tokens & Component Kits', 'Messaging & Brand Positioning Playbooks']
    },
    {
      vol: 'VOL.14',
      badge: 'VIRAL REACH',
      icon: 'fa-brands fa-instagram',
      iboxBg: 'var(--black)',
      iboxColor: '#ffffff',
      title: 'Social Media Dominance',
      desc: 'Native content distribution and community architecture across LinkedIn, Instagram, X (Twitter), and YouTube. Building real organic authority and loyal followers for your executive team.',
      deliverables: ['Daily Multichannel Publishing', 'Community Moderation & Engagement', 'Executive Personal Branding']
    },
    {
      vol: 'VOL.15',
      badge: 'EXPERIENTIAL',
      icon: 'fa-solid fa-calendar-check',
      iboxBg: 'var(--red)',
      iboxColor: '#ffffff',
      title: 'Global Event Management',
      desc: 'End-to-end corporate summit production, high-stakes product launches, and experiential VIP activations executed with military precision in Mumbai, Dubai, and worldwide.',
      deliverables: ['Corporate Product Launches', 'VIP Private Networking Summits', 'Hybrid Virtual & In-Person Systems']
    },
    {
      vol: 'VOL.16',
      badge: 'CONVERSION OPS',
      icon: 'fa-solid fa-chart-line',
      iboxBg: 'var(--yellow)',
      iboxColor: 'var(--black)',
      title: 'Funnel Optimization & CRO',
      desc: 'Scientific A/B testing of checkout funnels, landing pages, and lead intake sequences to maximize conversion rates and reduce customer acquisition costs (CAC).',
      deliverables: ['Landing Page A/B Testing', 'Heatmap & Dropoff Telemetry', 'Frictionless Checkout Redesigns']
    }
  ];

  const displayedServices = 
    activeTab === 'tech' ? techServices :
    activeTab === 'growth' ? growthServices :
    [...techServices, ...growthServices];

  return (
    <section id="services" className="relative py-24 bg-[#FAFAFA]">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="tag tag-red mb-3">
            Full-Spectrum Enterprise Stack
          </span>
          <h2 className="font-tech text-4xl sm:text-6xl text-black tracking-tight leading-none mt-2">
            CAPABILITIES THAT SCALE <span className="bg-yellow-300 px-2 py-0.5 border-2 border-black">GLOBAL ENTERPRISES</span>
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-3xl mx-auto">
            From autonomous AI agents and cloud infrastructure to multi-million dollar performance campaigns, we provide the complete dual-engine architecture high-growth international businesses need.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`btn text-xs py-3 px-6 cursor-pointer ${
                activeTab === 'all' ? 'bg-black text-white shadow-[4px_4px_0_#E21818]' : 'bg-white text-black'
              }`}
            >
              All Capabilities (16 Volumes)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tech')}
              className={`btn text-xs py-3 px-6 cursor-pointer ${
                activeTab === 'tech' ? 'bg-red-600 text-white shadow-[4px_4px_0_#080808]' : 'bg-white text-black'
              }`}
            >
              <i className="fa-solid fa-code mr-1.5" />
              Pillar 1: AI &amp; Software Engineering
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('growth')}
              className={`btn text-xs py-3 px-6 cursor-pointer ${
                activeTab === 'growth' ? 'bg-yellow-400 text-black shadow-[4px_4px_0_#080808]' : 'bg-white text-black'
              }`}
            >
              <i className="fa-solid fa-chart-line mr-1.5" />
              Pillar 2: Performance Marketing &amp; Growth
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">
          {displayedServices.map((srv, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => openQuickView(srv)}
              className="panel bg-white p-6 flex flex-col justify-between hover:translate-y-[-4px] transition-all text-left cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="ibox w-11 h-11"
                    style={{ background: srv.iboxBg, color: srv.iboxColor }}
                  >
                    <i className={`${srv.icon} text-lg`} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-gray-100 text-gray-800 px-2 py-0.5 border border-gray-400">
                      {srv.badge}
                    </span>
                    <span className="font-tech text-xs text-red-600">
                      {srv.vol}
                    </span>
                  </div>
                </div>

                <h3 className="font-tech text-xl text-black mb-2 leading-tight">
                  {srv.title}
                </h3>

                <p className="font-medium text-xs text-gray-700 leading-relaxed mb-4">
                  {srv.desc}
                </p>
              </div>

              {/* Key Deliverables Pill */}
              <div className="pt-3 border-t-2 border-dashed border-gray-200 mt-auto w-full">
                <p className="text-[10px] font-extrabold uppercase text-gray-500 mb-1.5 tracking-wider">
                  Key Deliverables:
                </p>
                <ul className="space-y-1 text-[11px] font-bold text-black">
                  {srv.deliverables.map((item, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-1.5">
                      <span className="text-red-600 text-[10px]">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200 w-full flex items-center justify-between text-xs font-bold text-red-600">
                <span>Quick Overview</span>
                <i className="fa-solid fa-up-right-from-square text-[10px]" />
              </div>
            </button>
          ))}
        </div>

        {/* Callout Strip for Custom Tech Architecture */}
        <div className="mt-14 panel bg-black text-white p-8 border-3 border-black flex flex-col md:flex-row items-center justify-between gap-6 shadow-[6px_6px_0_#FFD700]">
          <div>
            <span className="tag tag-yellow text-xs mb-2">CUSTOM ARCHITECTURE CALL</span>
            <h3 className="font-tech text-2xl sm:text-3xl text-white">
              NEED A PROPRIETARY AI SYSTEM, CUSTOM ERP OR CROSS-BORDER CAMPAIGN?
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">
              Speak directly with our senior technology architects and performance strategists under a strict NDA.
            </p>
          </div>
          <a href="#contact" className="btn btn-red whitespace-nowrap text-xs py-3.5 px-6">
            Schedule Architecture Review →
          </a>
        </div>

      </div>

      {/* In-Page Service Quick-View Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[140] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="panel-static bg-white text-black w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 border-3 border-black shadow-[8px_8px_0_#E21818]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-black">
              <div className="flex items-center gap-3">
                <div
                  className="ibox w-12 h-12 shrink-0"
                  style={{ background: selectedService.iboxBg, color: selectedService.iboxColor }}
                >
                  <i className={`${selectedService.icon} text-xl`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="tag tag-red text-[10px]">{selectedService.badge}</span>
                    <span className="font-tech text-xs text-black">{selectedService.vol}</span>
                  </div>
                  <h3 id="service-modal-title" className="font-tech text-2xl sm:text-3xl text-black leading-none">
                    {selectedService.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="w-9 h-9 border-2 border-black bg-white hover:bg-yellow-300 flex items-center justify-center font-black cursor-pointer shrink-0"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-gray-800 leading-relaxed mt-5">
              {selectedService.fullDesc}
            </p>

            {selectedService.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                {selectedService.metrics.map((metric, mIdx) => (
                  <div key={mIdx} className="bg-gray-50 border-2 border-black p-3 text-center">
                    <p className="font-tech text-xl sm:text-2xl text-red-600 leading-none">{metric.value}</p>
                    <p className="text-[10px] font-extrabold uppercase text-gray-600 mt-1">{metric.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5 mt-6">
              <div className="bg-gray-50 p-4 border-2 border-black">
                <p className="text-[11px] font-black uppercase text-red-600 mb-2 tracking-wider">
                  Core Deliverables
                </p>
                <ul className="space-y-1.5 text-xs font-bold text-black">
                  {selectedService.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <i className="fa-solid fa-check text-emerald-600 text-[10px]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedService.useCases.length > 0 && (
                <div className="bg-gray-50 p-4 border-2 border-black">
                  <p className="text-[11px] font-black uppercase text-red-600 mb-2 tracking-wider">
                    Ideal Use Cases
                  </p>
                  <ul className="space-y-1.5 text-xs font-bold text-black">
                    {selectedService.useCases.slice(0, 4).map((uc, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-red-600 text-[10px]">▸</span>
                        <span>{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {selectedService.technologies.length > 0 && (
              <div className="mt-5">
                <p className="text-[10px] font-black uppercase text-gray-500 mb-2 tracking-wider">
                  Technologies &amp; Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedService.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-bold bg-yellow-300 text-black px-2.5 py-1 border border-black"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-5 border-t-2 border-black flex flex-col sm:flex-row gap-3 justify-end">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="btn btn-outline text-xs py-3 px-5 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleRequestService}
                className="btn btn-red text-xs py-3 px-6 cursor-pointer"
              >
                <span>Request {selectedService.title}</span>
                <i className="fa-solid fa-arrow-right text-[11px]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
