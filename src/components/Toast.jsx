import React from 'react';

export default function Toast({ show }) {
  if (!show) return null;

  return (
    <div
      id="formToast"
      className="panel panel-yellow fixed bottom-8 left-1/2 z-[150] px-6 py-4 font-bold show"
      style={{
        transform: 'translateX(-50%) translateY(0)',
        whiteSpace: 'nowrap'
      }}
      role="status"
      aria-live="polite"
    >
      <i
        className="fa-solid fa-bolt mr-2"
        style={{ color: 'var(--red)', fontSize: '1.2rem' }}
      />
      Message sent! We'll reply faster than a speeding bullet!
    </div>
  );
}
