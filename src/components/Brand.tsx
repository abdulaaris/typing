import React from 'react';

/** Original keycap-inspired Typing-iFa identity. */
export const BrandMark: React.FC<{ className?: string }> = ({ className = 'brand-mark' }) => (
  <svg className={className} viewBox="0 0 48 48" role="img" aria-label="Typing-iFa logo">
    <rect width="48" height="48" rx="13" fill="#17282d"/>
    <path d="M11 13h25v5H26v19h-6V18H11z" fill="#f8fffa"/>
    <path d="M31 27h6v10h-6z" fill="#b9f377"/>
    <rect x="31" y="20" width="6" height="5" rx="2.5" fill="#b9f377"/>
  </svg>
);

export const Brand: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <span className={'brand-lockup' + (light ? ' brand-light' : '')}>
    <BrandMark />
    <span className="brand-type">Typing<span>-iFa</span><small>TYPING ACADEMY</small></span>
  </span>
);
