import React, { useState } from 'react';

export default function Contact({ onMessageSent }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    timezone: '',
    ndaRequired: false,
    message: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('⚡ Please fill in all required fields (Name, Work Email, and Project Details)!');
      return;
    }

    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      service: '',
      budget: '',
      timezone: '',
      ndaRequired: false,
      message: ''
    });
    setError('');
    if (onMessageSent) onMessageSent();
  };

  return (
    <section id="contact" className="relative py-24 bg-[#FAFAFA]">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="tag tag-red mb-3">
            Start An Enterprise Engagement
          </span>
          <h2 className="font-tech text-4xl sm:text-6xl text-black tracking-tight leading-none mt-2">
            LET'S ARCHITECT &amp; SCALE <span className="bg-yellow-300 px-2 py-0.5 border-2 border-black">YOUR VISION</span>
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Direct access to our senior tech architects and growth directors. We respond within 12 hours with a comprehensive technical roadmap and project scoping.
          </p>
        </div>

        {/* 3 Key Contact Pillars: Email, Phone, Location */}
        <div className="grid sm:grid-cols-3 gap-5 mb-12">
          {/* 1. Official Email */}
          <a
            href="mailto:rudravanshi@placingnes.com"
            className="panel bg-white p-6 border-3 border-black shadow-[5px_5px_0_#080808] hover:shadow-[7px_7px_0_#E21818] transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 bg-yellow-400 text-black border-2 border-black flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-envelope" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                Direct Inquiries
              </span>
              <p className="font-extrabold text-sm text-black truncate group-hover:text-red-600 transition-colors">
                rudravanshi@placingnes.com
              </p>
              <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                12h Guaranteed Response
              </span>
            </div>
          </a>

          {/* 2. Direct Phone & WhatsApp */}
          <a
            href="tel:+918857857667"
            className="panel bg-white p-6 border-3 border-black shadow-[5px_5px_0_#080808] hover:shadow-[7px_7px_0_#E21818] transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 bg-red-600 text-white border-2 border-black flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-phone" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                Direct Phone / WhatsApp
              </span>
              <p className="font-extrabold text-sm text-black truncate group-hover:text-red-600 transition-colors">
                +91 88 57 85 76 67
              </p>
              <span className="text-[11px] text-gray-600 font-bold block mt-0.5">
                Direct Line &amp; Escalation
              </span>
            </div>
          </a>

          {/* 3. Primary Location */}
          <div className="panel bg-white p-6 border-3 border-black shadow-[5px_5px_0_#080808] flex items-center gap-4">
            <div className="w-12 h-12 bg-black text-yellow-400 border-2 border-black flex items-center justify-center text-xl shrink-0">
              <i className="fa-solid fa-location-dot" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                Global Headquarters
              </span>
              <p className="font-extrabold text-sm text-black truncate">
                Based in Mumbai, India
              </p>
              <span className="text-[11px] text-gray-600 font-bold block mt-0.5">
                Serving US, UK, UAE &amp; APAC
              </span>
            </div>
          </div>
        </div>

        {/* Main Grid: Left Leadership Access Panel + Right Intake Form */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Direct Founder & Leadership Access (5 cols) */}
          <div className="lg:col-span-5 panel bg-black text-white p-8 md:p-10 shadow-[6px_6px_0_#E21818] border-3 border-black">
            <div className="flex items-center gap-2 mb-6">
              <span className="pulse-dot" />
              <span className="font-tech text-xs tracking-widest text-yellow-400 uppercase">
                EXECUTIVE ESCALATION &amp; INQUIRIES
              </span>
            </div>

            <h3 className="font-tech text-2xl sm:text-3xl text-white mb-4 leading-tight">
              SPEAK DIRECTLY WITH OUR ARCHITECTS &amp; FOUNDERS
            </h3>

            <p className="text-gray-300 font-medium text-xs sm:text-sm leading-relaxed mb-6">
              No junior account managers. Every strategic inquiry is reviewed personally by co-founder Rudra and our senior engineering leadership under mutual confidentiality.
            </p>

            <div className="space-y-5 pt-4 border-t border-gray-800">
              {/* Email */}
              <a
                href="mailto:rudravanshi@placingnes.com"
                className="flex items-center gap-4 text-sm font-bold text-gray-200 hover:text-yellow-400 transition-colors group"
              >
                <div className="w-11 h-11 border-2 border-yellow-400 bg-yellow-400/10 text-yellow-400 flex items-center justify-center text-base group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-envelope" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-wider text-yellow-400">Executive Email</p>
                  <p className="text-white text-xs sm:text-sm font-bold">rudravanshi@placingnes.com</p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+918857857667"
                className="flex items-center gap-4 text-sm font-bold text-gray-200 hover:text-red-400 transition-colors group"
              >
                <div className="w-11 h-11 border-2 border-red-500 bg-red-500/10 text-red-400 flex items-center justify-center text-base group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-phone" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-wider text-red-400">Direct Line / WhatsApp</p>
                  <p className="text-white text-xs sm:text-sm font-bold">+91 88 57 85 76 67</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 text-sm font-bold text-gray-200">
                <div className="w-11 h-11 border-2 border-emerald-500 bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-base">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-wider text-emerald-400">Global Operations</p>
                  <p className="text-white text-xs sm:text-sm font-bold">Based in Mumbai, India</p>
                </div>
              </div>
            </div>

            {/* Global Guarantees Box */}
            <div className="mt-8 p-4 bg-[#14141A] border border-gray-800 text-xs text-gray-300 space-y-2">
              <div className="flex items-center gap-2 text-yellow-400 font-bold">
                <i className="fa-solid fa-shield-halved" />
                <span>Standard Global Engagement Protections</span>
              </div>
              <p className="text-[11px] leading-relaxed text-gray-400">
                We routinely execute client-provided bilateral NDAs. All intellectual property, code repositories, and ad accounts remain 100% owned by your company.
              </p>
            </div>
          </div>

          {/* Right Column: High-Trust Enterprise Intake Form (7 cols) */}
          <div className="lg:col-span-7 panel bg-white p-8 md:p-10 shadow-[6px_6px_0_#080808] border-3 border-black">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="cinput"
                    placeholder="e.g. Alex Morgan"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Work Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="cinput"
                    placeholder="alex@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Company / Organization
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    className="cinput"
                    placeholder="e.g. Acme Technologies Ltd"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Phone / WhatsApp (With Country Code)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="cinput"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Primary Solution Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="cinput appearance-none cursor-pointer text-xs font-bold"
                  >
                    <option value="">Select primary need…</option>
                    <option>Autonomous AI Agents &amp; RAG Systems</option>
                    <option>Custom SaaS Platform Development</option>
                    <option>CRM &amp; ERP Enterprise Architecture</option>
                    <option>Mobile App Development (iOS &amp; Android)</option>
                    <option>Cloud Infrastructure &amp; DevOps (AWS/GCP)</option>
                    <option>Performance Paid Media (Meta &amp; Google Ads)</option>
                    <option>Technical SEO &amp; Organic Dominance</option>
                    <option>Celebrity &amp; Influencer Endorsements</option>
                    <option>Full-Service Tech + Marketing Pod</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Project / Monthly Budget (USD)
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="cinput appearance-none cursor-pointer text-xs font-bold"
                  >
                    <option value="">Select investment tier…</option>
                    <option>$3,000 - $7,500 / month</option>
                    <option>$7,500 - $15,000 / month</option>
                    <option>$15,000 - $50,000 / month</option>
                    <option>$50,000+ Enterprise Contract</option>
                    <option>Equivalent in INR (₹) / AED (د.إ)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Project Scope &amp; Growth Objectives *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="cinput resize-y text-xs font-medium"
                    placeholder="Briefly describe your product, current tech stack, revenue goals, and target timeline…"
                  />
                </div>

                {/* Mutual NDA Checkbox */}
                <div className="sm:col-span-2 flex items-center gap-2.5 pt-1">
                  <input
                    id="ndaRequired"
                    name="ndaRequired"
                    type="checkbox"
                    checked={formData.ndaRequired}
                    onChange={handleChange}
                    className="w-4 h-4 accent-red-600 border-2 border-black cursor-pointer"
                  />
                  <label htmlFor="ndaRequired" className="text-xs font-bold text-gray-800 cursor-pointer select-none">
                    Please send a mutual Non-Disclosure Agreement (NDA) before our technical call
                  </label>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-100 border-2 border-red-600 text-red-800 font-bold text-xs flex items-center gap-2">
                  <i className="fa-solid fa-triangle-exclamation" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-red mt-6 w-full text-sm py-4 shadow-[4px_4px_0_#080808]"
              >
                <span>Submit Strategy Request // 12h Response Guarantee</span>
                <i className="fa-solid fa-paper-plane" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
