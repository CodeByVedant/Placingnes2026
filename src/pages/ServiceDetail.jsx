import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getServiceById, servicesData } from '../data/servicesData';

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = getServiceById(serviceId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  // Function to handle navigation to services section
  const handleBackToServices = (e) => {
    e.preventDefault();
    navigate('/');
    // Wait for navigation to complete, then scroll to services
    setTimeout(() => {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="font-tech text-4xl text-black mb-4">Service Not Found</h1>
          <button onClick={() => navigate('/')} className="btn btn-red">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Back Navigation with Quick Links */}
      <div className="border-b-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Back Link */}
            <a
              href="#services"
              onClick={handleBackToServices}
              className="inline-flex items-center gap-2 font-bold text-sm hover:text-red-600 transition-colors cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              <i className="fa-solid fa-arrow-left"></i>
              <span>Back to All Services</span>
            </a>

       
          </div>
        </div>
      </div>

      {/* Service Hero */}
      <section className="py-12 md:py-16 border-b-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Icon */}
            <div 
              className="w-20 h-20 md:w-24 md:h-24 border-3 border-black flex items-center justify-center text-4xl shadow-[6px_6px_0_#080808] flex-shrink-0"
              style={{ backgroundColor: service.vol.includes('VOL') ? '#E21818' : '#FFD700', color: '#FFF' }}
            >
              <i className={service.icon}></i>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="tag tag-red">{service.badge}</span>
                <span className="tag tag-black">{service.vol}</span>
              </div>
              <h1 className="font-tech text-4xl sm:text-5xl md:text-6xl leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                {service.title}
              </h1>
              <p className="text-lg md:text-xl font-bold leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {service.fullDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-12 border-b-3" style={{ borderColor: 'var(--border-color)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="font-tech text-2xl sm:text-3xl mb-8" style={{ color: 'var(--text-primary)' }}>
            KEY METRICS & OUTCOMES
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {service.metrics.map((metric, idx) => (
              <div key={idx} className="panel bg-white p-6 text-center border-3 border-black shadow-[4px_4px_0_#080808]">
                <p className="font-tech text-3xl md:text-4xl text-red-600 mb-2">{metric.value}</p>
                <p className="text-xs font-bold uppercase text-gray-700">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-12 border-b-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="font-tech text-2xl sm:text-3xl mb-8" style={{ color: 'var(--text-primary)' }}>
            YOUR DEDICATED TEAM
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {service.teamMembers.map((member, idx) => (
              <div key={idx} className="panel bg-white p-6 border-3 border-black shadow-[4px_4px_0_#080808]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-600 text-white border-2 border-black flex items-center justify-center font-tech text-xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-tech text-lg text-black">{member.name}</h3>
                    <p className="text-xs font-bold text-red-600 uppercase">{member.role}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-700 leading-relaxed">
                  {member.responsibility}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="py-12 border-b-3" style={{ borderColor: 'var(--border-color)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="font-tech text-2xl sm:text-3xl mb-8" style={{ color: 'var(--text-primary)' }}>
            5-STEP DELIVERY PROCESS
          </h2>
          
          {/* Process Steps */}
          <div className="space-y-6">
            {service.deliveryProcess.map((process, idx) => (
              <div key={idx} className="panel bg-white p-6 md:p-8 border-3 border-black shadow-[4px_4px_0_#080808]">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-yellow-300 border-3 border-black flex items-center justify-center">
                      <span className="font-tech text-3xl text-black">{process.step}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3 className="font-tech text-xl sm:text-2xl text-black">{process.title}</h3>
                      <span className="tag tag-black text-xs">{process.duration}</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-4">
                      {process.description}
                    </p>

                    {/* Deliverables */}
                    <div>
                      <p className="text-xs font-black uppercase text-gray-500 mb-2">Deliverables:</p>
                      <div className="flex flex-wrap gap-2">
                        {process.deliverables.map((deliverable, dIdx) => (
                          <span 
                            key={dIdx}
                            className="text-xs font-bold bg-gray-100 text-gray-800 px-3 py-1 border border-black"
                          >
                            {deliverable}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow to next step */}
                {idx < service.deliveryProcess.length - 1 && (
                  <div className="flex justify-center mt-6">
                    <i className="fa-solid fa-arrow-down text-2xl text-red-600"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-12 border-b-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="font-tech text-2xl sm:text-3xl mb-8" style={{ color: 'var(--text-primary)' }}>
            TECHNOLOGIES & TOOLS
          </h2>
          <div className="flex flex-wrap gap-3">
            {service.technologies.map((tech, idx) => (
              <span 
                key={idx}
                className="panel bg-white px-4 py-2 text-sm font-bold border-2 border-black shadow-[3px_3px_0_#080808]"
                style={{ color: 'var(--text-primary)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-12 border-b-3" style={{ borderColor: 'var(--border-color)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="font-tech text-2xl sm:text-3xl mb-8" style={{ color: 'var(--text-primary)' }}>
            COMMON USE CASES
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.useCases.map((useCase, idx) => (
              <div 
                key={idx}
                className="panel bg-white p-4 border-2 border-black flex items-center gap-3"
              >
                <i className="fa-solid fa-check-circle text-green-600 text-lg flex-shrink-0"></i>
                <span className="text-sm font-bold text-gray-800">{useCase}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="font-tech text-3xl sm:text-4xl md:text-5xl mb-6">
            READY TO GET STARTED?
          </h2>
          <p className="text-lg font-bold text-gray-300 mb-8">
            Let's discuss how we can deliver {service.title} for your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#contact" className="btn btn-red text-base py-4 px-8">
              <span>Start Your Project</span>
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
            <a 
              href="#services" 
              onClick={handleBackToServices}
              className="btn btn-yellow text-base py-4 px-8 cursor-pointer"
            >
              <span>View All Services</span>
            </a>
          </div>
        </div>
      </section>

      {/* Browse Other Services Section */}
      <section className="py-16 border-t-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <span className="tag tag-red mb-3 inline-block">EXPAND YOUR SOLUTIONS</span>
            <h2 className="font-tech text-3xl sm:text-4xl md:text-5xl mb-4" style={{ color: 'var(--text-primary)' }}>
              BROWSE OTHER SERVICES
            </h2>
            <p className="text-base font-bold" style={{ color: 'var(--text-secondary)' }}>
              Explore our complete range of enterprise solutions
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData
              .filter(s => s.id !== serviceId) // Exclude current service
              .map((otherService) => (
                <Link
                  key={otherService.id}
                  to={`/service/${otherService.id}`}
                  className="panel bg-white p-6 border-3 border-black shadow-[4px_4px_0_#080808] hover:shadow-[6px_6px_0_#E21818] transition-all group"
                >
                  {/* Service Icon & Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-14 h-14 border-3 border-black flex items-center justify-center text-2xl shadow-[3px_3px_0_#080808] group-hover:shadow-[4px_4px_0_#E21818] transition-all"
                      style={{ 
                        backgroundColor: otherService.vol.includes('VOL') ? '#E21818' : '#FFD700',
                        color: '#FFF'
                      }}
                    >
                      <i className={otherService.icon}></i>
                    </div>
                    <span className="tag tag-black text-xs">{otherService.vol}</span>
                  </div>

                  {/* Service Info */}
                  <div className="mb-3">
                    <span className="tag tag-yellow text-[10px] mb-2 inline-block">{otherService.badge}</span>
                    <h3 className="font-tech text-xl text-black mb-2 group-hover:text-red-600 transition-colors">
                      {otherService.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-sm font-semibold text-gray-700 mb-4 leading-relaxed">
                    {otherService.shortDesc}
                  </p>

                  {/* View Details Button */}
                  <div className="flex items-center gap-2 text-red-600 font-bold text-sm group-hover:gap-3 transition-all">
                    <span>View Details</span>
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </div>
                </Link>
              ))}
          </div>

          {/* Back to All Services CTA */}
          <div className="text-center mt-10">
            <a
              href="#services"
              onClick={handleBackToServices}
              className="btn btn-black inline-flex items-center gap-3 text-base py-4 px-8 cursor-pointer"
            >
              <i className="fa-solid fa-th text-sm"></i>
              <span>View All Services</span>
            </a>
          </div>
        </div>
      </section>

      {/* Related Pages Quick Links */}
      <section className="py-12 border-t-3" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h3 className="font-tech text-xl sm:text-2xl mb-6 text-center" style={{ color: 'var(--text-primary)' }}>
            EXPLORE MORE
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <Link to="/" className="panel bg-white p-4 text-center border-2 border-black hover:shadow-[4px_4px_0_#E21818] transition-all">
              <i className="fa-solid fa-home text-2xl text-red-600 mb-2"></i>
              <p className="text-xs font-bold text-black">Home</p>
            </Link>
            <Link to="/#about" className="panel bg-white p-4 text-center border-2 border-black hover:shadow-[4px_4px_0_#E21818] transition-all">
              <i className="fa-solid fa-info-circle text-2xl text-red-600 mb-2"></i>
              <p className="text-xs font-bold text-black">About Us</p>
            </Link>
            <a 
              href="#services" 
              onClick={handleBackToServices}
              className="panel bg-white p-4 text-center border-2 border-black hover:shadow-[4px_4px_0_#E21818] transition-all cursor-pointer"
            >
              <i className="fa-solid fa-briefcase text-2xl text-red-600 mb-2"></i>
              <p className="text-xs font-bold text-black">All Services</p>
            </a>
            <Link to="/#team" className="panel bg-white p-4 text-center border-2 border-black hover:shadow-[4px_4px_0_#E21818] transition-all">
              <i className="fa-solid fa-users text-2xl text-red-600 mb-2"></i>
              <p className="text-xs font-bold text-black">Our Team</p>
            </Link>
            <Link to="/#portfolio" className="panel bg-white p-4 text-center border-2 border-black hover:shadow-[4px_4px_0_#E21818] transition-all">
              <i className="fa-solid fa-folder-open text-2xl text-red-600 mb-2"></i>
              <p className="text-xs font-bold text-black">Portfolio</p>
            </Link>
            <Link to="/#contact" className="panel bg-white p-4 text-center border-2 border-black hover:shadow-[4px_4px_0_#E21818] transition-all">
              <i className="fa-solid fa-envelope text-2xl text-red-600 mb-2"></i>
              <p className="text-xs font-bold text-black">Contact</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
