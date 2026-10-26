import React from 'react';

export default function BrandLogo({ size = 'sm', className = '' }) {
  const sizeClass = {
    sm: 'brand-logo--sm',
    md: 'brand-logo--md',
    lg: 'brand-logo--lg',
    footer: 'brand-logo--lg brand-logo--footer',
    loader: 'brand-logo--md brand-logo--loader'
  }[size] || 'brand-logo--sm';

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
      className={`brand-logo ${sizeClass} ${className}`}
      aria-label="Placingnes"
    >
      <span className="brand-logo__word" data-text="PLACINGNES">
        PLACINGNES
      </span>
    </a>
  );
}
