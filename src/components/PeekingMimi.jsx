import React from 'react';

/**
 * PeekingMimi — Maskot kucing oren (warm ginger tabby) dengan outline indigo rapi
 * terinspirasi gaya editorial slide referensi, tampil tajam di atas latar Warm Cream & Soft Peach.
 */
const PeekingMimi = ({ className = 'w-56', eyeColor = '#3B5284' }) => {
  return (
    <svg
      viewBox="0 0 320 154"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      role="img"
      aria-label="Maskot kucing oren Mimi TemanKampus mengintip"
    >
      {/* Left sunburst rays */}
      <path d="M52 72 L24 44" stroke="#F6C453" strokeWidth="10" strokeLinecap="round" />
      <path d="M40 96 L12 86" stroke="#F6C453" strokeWidth="10" strokeLinecap="round" />

      {/* Right sunburst rays */}
      <path d="M268 72 L296 44" stroke="#F6C453" strokeWidth="10" strokeLinecap="round" />
      <path d="M280 96 L308 86" stroke="#F6C453" strokeWidth="10" strokeLinecap="round" />

      {/* Cat Ears & Head (Warm Ginger Orange with clean Indigo outline) */}
      <path
        d="M90 134 C88 92, 94 58, 102 28 C105 18, 114 17, 122 24 L145 48 C155 45, 165 45, 175 48 L198 24 C206 17, 215 18, 218 28 C226 58, 232 92, 230 134 Z"
        fill="#F2994A"
        stroke={eyeColor}
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      {/* Inner Ears (Indigo accent like reference) */}
      <path d="M111 39 L128 56 L107 66 Z" fill={eyeColor} />
      <path d="M209 39 L192 56 L213 66 Z" fill={eyeColor} />

      {/* Iconic 3 Forehead Tabby Stripes */}
      <path d="M160 49 L160 66" stroke="#D46F27" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M146 52 L149 65" stroke="#D46F27" strokeWidth="5" strokeLinecap="round" />
      <path d="M174 52 L171 65" stroke="#D46F27" strokeWidth="5" strokeLinecap="round" />

      {/* Soft Blush Cheeks */}
      <ellipse cx="122" cy="108" rx="9" ry="5" fill="#E8744F" fillOpacity="0.32" />
      <ellipse cx="198" cy="108" rx="9" ry="5" fill="#E8744F" fillOpacity="0.32" />

      {/* Winking Left Eye */}
      <path
        d="M122 92 Q136 82 148 92"
        stroke={eyeColor}
        strokeWidth="7.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Open Right Eye */}
      <ellipse cx="184" cy="90" rx="9" ry="13" fill={eyeColor} />

      {/* Nose */}
      <path
        d="M153 106 Q160 102 167 106 L160 115 Z"
        fill={eyeColor}
      />

      {/* Left Peeking Paw */}
      <path
        d="M64 148 C64 118, 84 106, 102 110 C118 114, 126 128, 124 148 Z"
        fill="#F2994A"
        stroke={eyeColor}
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <line x1="84" y1="126" x2="84" y2="145" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />
      <line x1="102" y1="126" x2="102" y2="145" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />

      {/* Right Peeking Paw */}
      <path
        d="M256 148 C256 118, 236 106, 218 110 C202 114, 194 128, 196 148 Z"
        fill="#F2994A"
        stroke={eyeColor}
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <line x1="236" y1="126" x2="236" y2="145" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />
      <line x1="218" y1="126" x2="218" y2="145" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

export default PeekingMimi;
