import React from 'react';

export default function Toast({
  show,
  message = "Inquiry received! Our architects will respond within 12 hours."
}) {
  if (!show) return null;

  return (
    <div
      id="formToast"
      className="panel panel-yellow fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] w-[calc(100vw-2rem)] sm:w-auto max-w-lg px-5 py-3.5 font-bold show text-xs sm:text-sm text-center sm:text-left"
      role="status"
      aria-live="polite"
    >
      <i
        className="fa-solid fa-bolt mr-2"
        style={{ color: 'var(--red)', fontSize: '1.1rem' }}
      />
      <span>{message}</span>
    </div>
  );
}
