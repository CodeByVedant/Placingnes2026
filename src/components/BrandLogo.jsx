import React from 'react';

export default function BrandLogo({ size = 'sm', className = '', showLogoImage = true }) {
  const sizeClass = {
    sm: 'brand-logo--sm',
    md: 'brand-logo--md',
    lg: 'brand-logo--lg',
    footer: 'brand-logo--lg brand-logo--footer',
    loader: 'brand-logo--md brand-logo--loader'
  }[size] || 'brand-logo--sm';

  // Logo image sizes based on size prop
  const logoSize = {
    sm: 'w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16',
    md: 'w-16 h-16 lg:w-20 lg:h-20',
    lg: 'w-20 h-20 lg:w-24 lg:h-24',
    footer: 'w-12 h-12 md:w-14 md:h-14',
    loader: 'w-24 h-24 lg:w-28 lg:h-28'
  }[size] || 'w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16';

  const handleClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.pushState) {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  return (
    <a
      href="#"
      onClick={handleClick}
      className={`brand-logo ${sizeClass} ${className} !flex items-center ${size === 'footer' ? 'gap-2' : 'gap-3 sm:gap-4'}`}
      aria-label="Placingnes"
      style={{ display: 'flex' }}
    >
      {showLogoImage && size !== 'sm' && (
        <img 
          src="/assets/logo.png" 
          alt="Placingnes" 
          className={`${logoSize} object-contain flex-shrink-0`}
        />
      )}
      <span className="brand-logo__word inline-block" data-text="PLACINGNES">
        PLACINGNES
      </span>
    </a>
  );
}
