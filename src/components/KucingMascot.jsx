import React from 'react';

/**
 * KucingMascot — Maskot tunggal Mimi Kucing Oren (Warm Ginger Tabby)
 * Satu keluarga visual 100% dengan PeekingMimi (bulu #F2994A, belang #D46F27, outline #3B5284).
 * pose: 'happy' | 'stressed' | 'mark'
 * size: number px (default 120)
 */
const KucingMascot = ({ pose = 'happy', size = 120, className = '' }) => {
  if (pose === 'mark') {
    return (
      <span
        style={{ width: size, height: size }}
        className={`inline-flex items-center justify-center rounded-xl bg-peach border border-peach-border overflow-hidden shrink-0 ${className}`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-0.5 select-none"
          role="img"
          aria-label="Logo maskot kucing oren Mimi TemanKampus"
        >
          {/* Head & Ears */}
          <path
            d="M12 52 C11 36, 13 22, 16 12 C17 9, 20 9, 23 11 L30 19 C32 18.5, 32 18.5, 34 19 L41 11 C44 9, 47 9, 48 12 C51 22, 53 36, 52 52 C46 56, 18 56, 12 52 Z"
            fill="#F2994A"
            stroke="#3B5284"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Inner Ears */}
          <path d="M19 16 L24 22 L17 26 Z" fill="#3B5284" />
          <path d="M45 16 L40 22 L47 26 Z" fill="#3B5284" />
          {/* 3 Forehead Tabby Stripes */}
          <line x1="32" y1="20" x2="32" y2="27" stroke="#D46F27" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="27" y1="21" x2="28.5" y2="26.5" stroke="#D46F27" strokeWidth="2.1" strokeLinecap="round" />
          <line x1="37" y1="21" x2="35.5" y2="26.5" stroke="#D46F27" strokeWidth="2.1" strokeLinecap="round" />
          {/* Blush */}
          <ellipse cx="21" cy="40" rx="3.5" ry="2.2" fill="#E8744F" fillOpacity="0.4" />
          <ellipse cx="43" cy="40" rx="3.5" ry="2.2" fill="#E8744F" fillOpacity="0.4" />
          {/* Eyes (winking left + open right) */}
          <path d="M21 35 Q24.5 32 28 35" stroke="#3B5284" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="40" cy="34.5" rx="2.8" ry="3.8" fill="#3B5284" />
          {/* Nose & Smile */}
          <path d="M30 40 L34 40 L32 42.5 Z" fill="#3B5284" />
          <path d="M28.5 44.5 Q32 47 35.5 44.5" stroke="#3B5284" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`select-none shrink-0 ${className}`}
      role="img"
      aria-label="Maskot kucing oren Mimi TemanKampus"
    >
      {/* Soft Peach Backdrop Circle */}
      <circle cx="60" cy="62" r="50" fill="#FDF3E7" stroke="#F2994A" strokeOpacity="0.3" strokeWidth="2" />
      {/* Sunburst sparks */}
      <path d="M18 36 L10 28" stroke="#F6C453" strokeWidth="4" strokeLinecap="round" />
      <path d="M102 36 L110 28" stroke="#F6C453" strokeWidth="4" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="60" cy="94" rx="28" ry="19" fill="#F2994A" stroke="#3B5284" strokeWidth="3" />
      {/* Indigo scarf */}
      <path d="M38 78 Q60 88 82 78" stroke="#3B5284" strokeWidth="7" strokeLinecap="round" />
      {/* Head & Ears */}
      <path
        d="M26 70 C24 52, 27 34, 32 22 C33.5 18, 38 18, 41 21 L52 32 C57 31, 63 31, 68 32 L79 21 C82 18, 86.5 18, 88 22 C93 34, 96 52, 94 70 C86 80, 34 80, 26 70 Z"
        fill="#F2994A"
        stroke="#3B5284"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Inner Ears */}
      <path d="M36 28 L44 37 L34 42 Z" fill="#3B5284" />
      <path d="M84 28 L76 37 L86 42 Z" fill="#3B5284" />
      {/* 3 Forehead Tabby Stripes */}
      <line x1="60" y1="33" x2="60" y2="43" stroke="#D46F27" strokeWidth="3" strokeLinecap="round" />
      <line x1="52" y1="35" x2="54" y2="43" stroke="#D46F27" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="68" y1="35" x2="66" y2="43" stroke="#D46F27" strokeWidth="2.6" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="42" cy="62" rx="5.5" ry="3.2" fill="#E8744F" fillOpacity="0.4" />
      <ellipse cx="78" cy="62" rx="5.5" ry="3.2" fill="#E8744F" fillOpacity="0.4" />
      {/* Eyes */}
      {pose === 'stressed' ? (
        <>
          <path d="M43 53 L51 56 L43 59" stroke="#3B5284" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M77 53 L69 56 L77 59" stroke="#3B5284" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M42 55 Q47 50 52 55" stroke="#3B5284" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="73" cy="54" rx="4" ry="5.5" fill="#3B5284" />
        </>
      )}
      {/* Nose & Smile */}
      <path d="M57 61 L63 61 L60 65 Z" fill="#3B5284" />
      <path d="M54 68 Q60 72 66 68" stroke="#3B5284" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
};

export default KucingMascot;
