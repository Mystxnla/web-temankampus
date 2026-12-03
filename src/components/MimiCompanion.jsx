import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, ArrowRight, EyeOff } from 'lucide-react';
import { useMood } from '../context/MoodContext';

const PAGE_WHISPERS = {
  '/': {
    short: 'Halo, aku Mimi.',
    text: 'Aku Mimi, teman kuliahmu. Klik Beranda untuk lihat ruang belajar kita.',
    ctaLabel: 'Lihat Beranda',
    ctaTo: '/dashboard',
  },
  '/dashboard': {
    short: 'Pelan-pelan hari ini ya.',
    text: 'Pilih satu hal kecil yang paling ringan dulu, sisanya menyusul.',
    ctaLabel: 'Mulai fokus 25m',
    ctaTo: '/focus',
  },
  '/tasks': {
    short: 'Satu tugas dulu, yuk.',
    text: 'Kalau daftar tugas terasa panjang, kerjakan yang paling ringan 15 menit dulu.',
    ctaLabel: 'Buka Ruang Fokus',
    ctaTo: '/focus',
  },
  '/mood': {
    short: 'Perasaanmu valid kok.',
    text: 'Catat apa yang kamu rasakan hari ini pelan-pelan tanpa menghakimi diri sendiri.',
    ctaLabel: 'Cerita ke Mimi',
    ctaTo: '/curhat',
  },
  '/focus': {
    short: 'Aku temenin fokus 25m.',
    text: 'Pasang headphone dan fokus pelan-pelan. Jangan lupa minum saat istirahat.',
    ctaLabel: null,
    ctaTo: null,
  },
  '/curhat': {
    short: 'Aku siap dengerin.',
    text: 'Ruang ini privat di perangkatmu. Tulis saja apa pun yang sedang mengganjal.',
    ctaLabel: null,
    ctaTo: null,
  },
  '/community': {
    short: 'Kamu tidak sendirian.',
    text: 'Banyak teman sekampus yang merasakan hal serupa di semester ini.',
    ctaLabel: 'Cerita ke Mimi',
    ctaTo: '/curhat',
  },
  '/premium': {
    short: 'Pro sekarang Rp 15.000.',
    text: 'Paket bulanan lebih hemat dengan pembayaran Midtrans instan.',
    ctaLabel: null,
    ctaTo: null,
  },
  '/auth': {
    short: 'Bisa coba tanpa daftar.',
    text: 'Kamu bisa langsung masuk sebagai tamu anonim dulu kapan saja.',
    ctaLabel: null,
    ctaTo: null,
  },
};

/**
 * MimiCompanion — Maskot kucing oren duduk menemani di pojok kanan bawah setiap halaman.
 * Memiliki ekor melambai halus, napas pelan, kedip natural, telinga berkedut,
 * aksesori kontekstual (headphone di Ruang Fokus, teh hangat saat mood berat/Mood Tracker),
 * dan reaksi senyum hangat saat diklik/dielus.
 */
const MimiCompanion = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { todayMood } = useMood();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showBriefGreeting, setShowBriefGreeting] = useState(true);
  const [isPurring, setIsPurring] = useState(false);
  const containerRef = useRef(null);

  const isFocusMode = location.pathname === '/focus';
  const isCalmTeaMode =
    location.pathname === '/mood' ||
    todayMood?.moodId === 'stres' ||
    todayMood?.moodId === 'lelah';

  // Tampilkan sapaan 1 baris singkat tiap pindah halaman, lalu mereda otomatis setelah 5 detik
  useEffect(() => {
    setIsOpen(false);
    setShowBriefGreeting(true);
    const timer = setTimeout(() => {
      setShowBriefGreeting(false);
    }, 5200);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Tutup kartu pesan jika klik di luar atau tekan Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const baseWhisper = PAGE_WHISPERS[location.pathname] || PAGE_WHISPERS['/dashboard'];
  const whisper =
    location.pathname === '/dashboard' &&
    (todayMood?.moodId === 'stres' || todayMood?.moodId === 'lelah')
      ? {
          short: 'Istirahat sebentar yuk.',
          text: 'Kelihatannya hari ini agak berat. Ambil jeda sebentar atau cerita ke aku ya.',
          ctaLabel: 'Cerita ke Mimi',
          ctaTo: '/curhat',
        }
      : baseWhisper;

  const handleToggleMimi = () => {
    setShowBriefGreeting(false);
    setIsOpen((prev) => !prev);
    setIsPurring(true);
    setTimeout(() => setIsPurring(false), 1800);
  };

  // Mode diminimalkan: tab mungil di tepi bawah
  if (isMinimized) {
    return (
      <div className="hidden sm:block fixed bottom-0 right-6 z-40">
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          title="Panggil Mimi kembali"
          aria-label="Tampilkan Mimi pendamping"
          className="px-3.5 py-2 rounded-t-xl bg-paper-card border border-b-0 border-line-strong shadow-subtle text-xs font-medium text-ink-secondary hover:text-ink hover:bg-paper transition-colors flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-mimi-fur border border-accent/60" />
          <span>Panggil Mimi</span>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="hidden sm:flex flex-col items-end fixed bottom-0 right-5 lg:right-7 z-40 pointer-events-none"
    >
      {/* Expanded Quiet Card (on click) */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Pesan dari Mimi"
          className="pointer-events-auto mb-2 w-72 rounded-2xl bg-paper-card border border-line-strong shadow-float p-4 space-y-3 animate-enter"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-accent">Mimi · Teman kuliahmu</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsMinimized(true);
                }}
                title="Sembunyikan Mimi sementara"
                aria-label="Sembunyikan Mimi"
                className="h-6 px-2 rounded-md text-xs text-ink-muted hover:text-ink hover:bg-paper-raised inline-flex items-center gap-1 transition-colors"
              >
                <EyeOff className="w-3 h-3" strokeWidth={1.5} />
                <span>Sembunyikan</span>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup pesan Mimi"
                className="w-6 h-6 rounded-md text-ink-muted hover:text-ink hover:bg-paper-raised flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <p className="text-sm text-ink-secondary leading-relaxed">
            {whisper.text}
          </p>

          {whisper.ctaLabel && whisper.ctaTo && (
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                navigate(whisper.ctaTo);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline underline-offset-4"
            >
              <span>{whisper.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>
      )}

      {/* Brief Non-Intrusive Greeting Pill (auto-fades quietly, clickable) */}
      {!isOpen && showBriefGreeting && (
        <button
          type="button"
          onClick={handleToggleMimi}
          className="pointer-events-auto mb-1 mr-2 px-3.5 py-1.5 rounded-2xl rounded-br-sm bg-paper-card border border-line-strong shadow-subtle text-xs font-medium text-ink hover:border-accent/40 transition-colors animate-enter"
        >
          {whisper.short}
        </button>
      )}

      {/* Full Sitting Ginger Tabby Mimi Companion */}
      <button
        type="button"
        onClick={handleToggleMimi}
        aria-label="Sapa Mimi pendamping"
        aria-expanded={isOpen}
        title="Klik Mimi untuk menyapa"
        className="pointer-events-auto group focus:outline-none translate-y-1 hover:translate-y-0 transition-transform duration-200 ease-unslop"
      >
        <svg
          viewBox="0 0 164 128"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[132px] lg:w-[144px] h-auto select-none drop-shadow-[0_-2px_10px_rgba(30,41,59,0.08)]"
          aria-hidden="true"
        >
          {/* Swaying Ginger Tabby Tail (behind body, right side) */}
          <g className="mimi-tail">
            <path
              d="M114 108 C136 108, 148 92, 144 74 C142 66, 134 64, 131 71 C128 78, 131 92, 114 96 Z"
              fill="#F2994A"
              stroke="#3B5284"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M138 78 L143 81" stroke="#D46F27" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M135 88 L141 91" stroke="#D46F27" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Sitting Body */}
          <path
            d="M36 126 C34 94, 46 74, 76 74 C106 74, 118 94, 116 126 Z"
            fill="#F2994A"
            stroke="#3B5284"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Soft Cream Belly Patch */}
          <ellipse cx="76" cy="112" rx="22" ry="15" fill="#FFF2E2" />

          {/* Indigo Scarf Collar */}
          <path
            d="M46 79 Q76 92 106 79"
            stroke="#3B5284"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Breathing Head + Ears + Face */}
          <g className="mimi-breathe">
            {/* Left Ear */}
            <path
              d="M43 44 L48 16 C49 12, 54 12, 57 15 L69 29 Z"
              fill="#F2994A"
              stroke="#3B5284"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M50 22 L59 30 L48 34 Z" fill="#3B5284" />

            {/* Right Ear (subtle natural twitch) */}
            <g className="mimi-ear">
              <path
                d="M109 44 L104 16 C103 12, 98 12, 95 15 L83 29 Z"
                fill="#F2994A"
                stroke="#3B5284"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M102 22 L93 30 L104 34 Z" fill="#3B5284" />
            </g>

            {/* Headphone Band (only in Focus Timer mode) */}
            {isFocusMode && (
              <>
                <path
                  d="M34 52 C34 18, 118 18, 118 52"
                  stroke="#3B5284"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <rect x="27" y="45" width="11" height="20" rx="5.5" fill="#3B5284" />
                <rect x="114" y="45" width="11" height="20" rx="5.5" fill="#3B5284" />
              </>
            )}

            {/* Head */}
            <path
              d="M36 66 C34 45, 40 31, 52 26 C64 23, 88 23, 100 26 C112 31, 118 45, 116 66 C112 79, 98 84, 76 84 C54 84, 40 79, 36 66 Z"
              fill="#F2994A"
              stroke="#3B5284"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />

            {/* 3 Forehead Tabby Stripes */}
            <line x1="76" y1="26" x2="76" y2="38" stroke="#D46F27" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="66" y1="28" x2="68" y2="37" stroke="#D46F27" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="86" y1="28" x2="84" y2="37" stroke="#D46F27" strokeWidth="2.8" strokeLinecap="round" />

            {/* Cheek Blush */}
            <ellipse cx="52" cy="61" rx="6" ry="3.4" fill="#E8744F" fillOpacity="0.38" />
            <ellipse cx="100" cy="61" rx="6" ry="3.4" fill="#E8744F" fillOpacity="0.38" />

            {/* Eyes: Happy squint when clicked/open, otherwise natural blink */}
            {isPurring || isOpen ? (
              <>
                <path d="M54 53 Q60 46 66 53" stroke="#3B5284" strokeWidth="3.4" strokeLinecap="round" />
                <path d="M86 53 Q92 46 98 53" stroke="#3B5284" strokeWidth="3.4" strokeLinecap="round" />
              </>
            ) : (
              <g className="mimi-blink">
                <ellipse cx="60" cy="52" rx="4.2" ry="5.6" fill="#3B5284" />
                <ellipse cx="92" cy="52" rx="4.2" ry="5.6" fill="#3B5284" />
                <circle cx="61.6" cy="50" r="1.5" fill="#FFFFFF" />
                <circle cx="93.6" cy="50" r="1.5" fill="#FFFFFF" />
              </g>
            )}

            {/* Nose & Warm Smile */}
            <path d="M73 59 L79 59 L76 62.5 Z" fill="#3B5284" />
            <path
              d="M70 65.5 Q76 70 82 65.5"
              stroke="#3B5284"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Warm Tea Mug (shown on Mood page or when user feels stressed/tired) */}
          {isCalmTeaMode && (
            <g>
              <path
                d="M21 98 C19 92, 24 89, 21 84"
                stroke="#3B5284"
                strokeOpacity="0.45"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="mimi-steam"
              />
              <rect
                x="11"
                y="102"
                width="24"
                height="22"
                rx="6"
                fill="#FFFFFF"
                stroke="#3B5284"
                strokeWidth="2.8"
              />
              <path d="M11 108 C5 108, 5 119, 11 119" stroke="#3B5284" strokeWidth="2.6" fill="none" />
              <rect x="15" y="106" width="16" height="4" rx="2" fill="#F2994A" fillOpacity="0.6" />
            </g>
          )}

          {/* Grounded Front Paws resting cleanly on the bottom edge */}
          <path
            d="M44 127 C44 114, 52 109, 60 111 C67 113, 70 119, 69 127 Z"
            fill="#F2994A"
            stroke="#3B5284"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line x1="53" y1="118" x2="53" y2="126" stroke="#3B5284" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="61" y1="118" x2="61" y2="126" stroke="#3B5284" strokeWidth="2.4" strokeLinecap="round" />

          <path
            d="M108 127 C108 114, 100 109, 92 111 C85 113, 82 119, 83 127 Z"
            fill="#F2994A"
            stroke="#3B5284"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line x1="99" y1="118" x2="99" y2="126" stroke="#3B5284" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="91" y1="118" x2="91" y2="126" stroke="#3B5284" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
};

export default MimiCompanion;
