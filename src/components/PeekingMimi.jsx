import React from 'react';

/**
 * PeekingMimi — Maskot kucing kuning berkedip bergaya bold flat-vector
 * mengintip dari tepi kartu/section, lengkap dengan garis sunburst ceria.
 */
const PeekingMimi = ({ className = 'w-56', eyeColor = '#0D47C9' }) => {
  return (
    <svg
      viewBox="0 0 320 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      role="img"
      aria-label="Maskot kucing Mimi TemanKampus mengintip"
    >
      {/* Left sunburst rays */}
      <path d="M52 72 L24 44" stroke="#FDBB2D" strokeWidth="10" strokeLinecap="round" />
      <path d="M40 96 L12 86" stroke="#FDBB2D" strokeWidth="10" strokeLinecap="round" />

      {/* Right sunburst rays */}
      <path d="M268 72 L296 44" stroke="#FDBB2D" strokeWidth="10" strokeLinecap="round" />
      <path d="M280 96 L308 86" stroke="#FDBB2D" strokeWidth="10" strokeLinecap="round" />

      {/* Cat Ears & Head */}
      <path
        d="M90 132 C88 92, 94 58, 102 28 C105 18, 114 17, 122 24 L145 48 C155 45, 165 45, 175 48 L198 24 C206 17, 215 18, 218 28 C226 58, 232 92, 230 132 Z"
        fill="#FDBB2D"
      />
      {/* Inner Ears */}
      <path d="M111 40 L127 56 L108 66 Z" fill="#FFFBF2" fillOpacity="0.45" />
      <path d="M209 40 L193 56 L212 66 Z" fill="#FFFBF2" fillOpacity="0.45" />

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
        d="M64 146 C64 118, 84 106, 102 110 C118 114, 126 128, 124 146 Z"
        fill="#FDBB2D"
        stroke={eyeColor}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <line x1="84" y1="126" x2="84" y2="144" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />
      <line x1="102" y1="126" x2="102" y2="144" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />

      {/* Right Peeking Paw */}
      <path
        d="M256 146 C256 118, 236 106, 218 110 C202 114, 194 128, 196 146 Z"
        fill="#FDBB2D"
        stroke={eyeColor}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <line x1="236" y1="126" x2="236" y2="144" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />
      <line x1="218" y1="126" x2="218" y2="144" stroke={eyeColor} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

export default PeekingMimi;
