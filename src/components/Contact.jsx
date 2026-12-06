import React, { useState, useEffect } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{7,30}$/;

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  budget: '',
  timezone: '',
  ndaRequired: false,
  message: '',
  botcheck: ''
};

function validateForm(data) {
  const errors = {};
  const trimmedName = data.name.trim();
  const trimmedEmail = data.email.trim();
  const trimmedPhone = data.phone.trim();
  const trimmedMessage = data.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (trimmedPhone && !PHONE_REGEX.test(trimmedPhone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (trimmedMessage.length < 15) {
    errors.message = 'Please describe your project scope (at least 15 characters).';
  }

  return errors;
}

export default function Contact({ onMessageSent, preselectedInquiry }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (!preselectedInquiry) return;
    setFormData((prev) => ({
      ...prev,
      service: preselectedInquiry.service || prev.service,
      budget: preselectedInquiry.budget || prev.budget
    }));
    setSubmittedSuccess(false);
  }, [preselectedInquiry]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (error) setError('');
    if (submittedSuccess) setSubmittedSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent honeypot check
    if (formData.botcheck.trim()) {
      setFormData(INITIAL_FORM_DATA);
      setSubmittedSuccess(true);
      if (onMessageSent) onMessageSent();
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setError('⚡ Please review the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    setFieldErrors({});
    setSubmittedSuccess(false);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      phone: formData.phone.trim(),
      service: formData.service,
      budget: formData.budget,
      timezone: formData.timezone,
      ndaRequired: formData.ndaRequired,
      message: formData.message.trim(),
      botcheck: formData.botcheck
    };

    try {
      const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      let response;

      if (web3FormsKey) {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New Project Inquiry: ${payload.name}${payload.company ? ` (${payload.company})` : ''}`,
            from_name: 'Placingnes Website',
            name: payload.name,
            email: payload.email,
            company: payload.company || 'Not provided',
            phone: payload.phone || 'Not provided',
            service: payload.service || 'Not selected',
            budget: payload.budget || 'Not selected',
            timezone: payload.timezone || 'Not specified',
            nda_required: payload.ndaRequired ? 'Yes' : 'No',
            message: payload.message
          })
        });
      } else {
        const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });
      }

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || (data && data.success === false)) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        throw new Error(
          data?.error ||
            data?.message ||
            'Unable to send your request right now. Please email rudravanshi@placingnes.com directly.'
        );
      }

      setFormData(INITIAL_FORM_DATA);
      setSubmittedSuccess(true);
      if (onMessageSent) onMessageSent();
    } catch (err) {
      setError(
        err?.message ||
          'Network error while sending your request. Please try again or email rudravanshi@placingnes.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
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
            Direct access to our senior tech architects and growth directors. We respond within 2 hours with a comprehensive technical roadmap and project scoping.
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
                2h Guaranteed Response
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
              {/* Hidden spam honeypot field */}
              <input
                type="text"
                name="botcheck"
                value={formData.botcheck}
                onChange={handleChange}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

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
                    maxLength={100}
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`cinput ${fieldErrors.name ? 'border-red-600' : ''}`}
                    placeholder="e.g. Alex Morgan"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-[11px] font-bold text-red-600">{fieldErrors.name}</p>
                  )}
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
                    maxLength={254}
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`cinput ${fieldErrors.email ? 'border-red-600' : ''}`}
                    placeholder="alex@company.com"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-[11px] font-bold text-red-600">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Company / Organization
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    maxLength={120}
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
                    maxLength={30}
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className={`cinput ${fieldErrors.phone ? 'border-red-600' : ''}`}
                    placeholder="+1 (555) 000-0000"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-[11px] font-bold text-red-600">{fieldErrors.phone}</p>
                  )}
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
                    <option>Full-Stack Web Engineering</option>
                    <option>Cloud Infrastructure &amp; DevOps (AWS/GCP)</option>
                    <option>Performance Paid Media (Meta &amp; Google Ads)</option>
                    <option>Technical SEO &amp; Organic Dominance</option>
                    <option>Celebrity &amp; Influencer Endorsements</option>
                    <option>Brand, Video &amp; Social Growth Studio</option>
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
                  <label htmlFor="timezone" className="text-xs font-black uppercase text-gray-900 block mb-1.5 tracking-wider">
                    Preferred Call Timezone
                  </label>
                  <select
                    id="timezone"
                    name="timezone"
                    value={formData.timezone}
                    onChange={handleChange}
                    className="cinput appearance-none cursor-pointer text-xs font-bold"
                  >
                    <option value="">Select preferred timezone…</option>
                    <option>US Eastern (EST / EDT)</option>
                    <option>US Pacific (PST / PDT)</option>
                    <option>UK &amp; Europe (GMT / CET)</option>
                    <option>UAE / Middle East (GST)</option>
                    <option>India (IST)</option>
                    <option>APAC / Singapore / Australia</option>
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
                    maxLength={3000}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`cinput resize-y text-xs font-medium ${fieldErrors.message ? 'border-red-600' : ''}`}
                    placeholder="Briefly describe your product, current tech stack, revenue goals, and target timeline…"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-[11px] font-bold text-red-600">{fieldErrors.message}</p>
                  )}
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
                <div
                  role="alert"
                  className="mt-4 p-3 bg-red-100 border-2 border-red-600 text-red-800 font-bold text-xs flex items-center gap-2"
                >
                  <i className="fa-solid fa-triangle-exclamation" />
                  <span>{error}</span>
                </div>
              )}

              {submittedSuccess && (
                <div
                  role="status"
                  className="mt-4 p-3.5 bg-emerald-50 border-2 border-emerald-600 text-emerald-900 font-bold text-xs flex items-center gap-2"
                >
                  <i className="fa-solid fa-circle-check text-emerald-600 text-sm" />
                  <span>
                    Thank you! Your strategy request has been sent. Our architects will respond within 2 hours.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-red mt-6 w-full text-sm py-4 shadow-[4px_4px_0_#080808] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>
                  {isSubmitting
                    ? 'Sending Strategy Request…'
                    : 'Submit Strategy Request // 2h Response Guarantee'}
                </span>
                <i
                  className={`fa-solid ${
                    isSubmitting ? 'fa-spinner fa-spin' : 'fa-paper-plane'
                  }`}
                />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
