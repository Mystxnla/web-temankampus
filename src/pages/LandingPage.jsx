import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Smile,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  Sun,
  Cloud,
  CloudRain,
  Coffee,
  BookOpen,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePrivacy } from '../context/PrivacyContext';
import KucingMascot from '../components/KucingMascot';
import PeekingMimi from '../components/PeekingMimi';
import ClinicalDisclaimerBanner from '../components/layout/ClinicalDisclaimerBanner';

const FeatureMicroVisual = ({ type }) => {
  if (type === 'tasks') {
    return (
      <div className="p-3 rounded-xl bg-paper-card border border-line space-y-2 mb-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-ink">Revisi Bab 2</span>
          <span className="font-mono text-accent font-medium">75%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-paper-raised overflow-hidden">
          <div className="h-full w-3/4 rounded-full bg-accent" />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ink-muted">
          <span className="w-2 h-2 rounded-full bg-semantic-positive" />
          <span>3 dari 4 sub-tugas selesai</span>
        </div>
      </div>
    );
  }
  if (type === 'mood') {
    return (
      <div className="p-3 rounded-xl bg-paper-card border border-line space-y-2 mb-4">
        <div className="flex items-end justify-between gap-1.5 h-10 px-1">
          {[65, 80, 50, 75, 90, 85, 95].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-md ${
                i === 6 ? 'bg-accent' : 'bg-calm-surface border border-calm-border'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span>Tren 7 hari</span>
          <span className="text-semantic-positive font-medium">Stabil</span>
        </div>
      </div>
    );
  }
  if (type === 'focus') {
    return (
      <div className="p-3 rounded-xl bg-paper-card border border-line flex items-center gap-3 mb-4">
        <svg viewBox="0 0 44 44" className="w-11 h-11 shrink-0">
          <circle cx="22" cy="22" r="18" fill="none" stroke="#EAEBE3" strokeWidth="4" />
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="#356854"
            strokeWidth="4"
            strokeDasharray="113"
            strokeDashoffset="32"
            strokeLinecap="round"
            className="progress-ring"
          />
        </svg>
        <div className="min-w-0">
          <p className="font-mono text-base font-semibold text-ink tabular leading-tight">
            25:00
          </p>
          <p className="text-xs text-ink-muted truncate">Hujan kampus · Aktif</p>
        </div>
      </div>
    );
  }
  return (
    <div className="p-3 rounded-xl bg-calm-surface/70 border border-calm-border space-y-1.5 mb-4">
      <div className="flex items-center gap-2">
        <KucingMascot pose="mark" size={20} />
        <span className="text-xs font-semibold text-accent">Mimi AI</span>
      </div>
      <p className="text-xs text-ink-secondary leading-snug line-clamp-2">
        “Pelan-pelan ya, kita pecah revisinya jadi satu bagian kecil dulu.”
      </p>
    </div>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { openHelpModal, openPrivacyModal } = usePrivacy();
  const [selectedPreviewMood, setSelectedPreviewMood] = useState('baik');

  const features = [
    {
      num: '01',
      visualType: 'tasks',
      icon: CheckCircle2,
      title: 'Manajemen tugas',
      desc: 'Susun tugas per mata kuliah, pantau tenggat terdekat, dan lihat kalender akademik dalam satu daftar.',
      to: '/tasks',
    },
    {
      num: '02',
      visualType: 'mood',
      icon: Smile,
      title: 'Mood check-in',
      desc: 'Catat kondisi emosi serta tingkat energi harian untuk mengenali pola kelelahan sebelum menjadi burnout.',
      to: '/mood',
    },
    {
      num: '03',
      visualType: 'focus',
      icon: Clock,
      title: 'Ruang fokus pomodoro',
      desc: 'Sesi belajar 25 menit terukur dengan pengingat rehat dan suara latar hujan kampus.',
      to: '/focus',
    },
    {
      num: '04',
      visualType: 'curhat',
      icon: MessageCircle,
      title: 'Teman curhat Mimi',
      desc: 'Ruang percakapan privat untuk mengurai tekanan kuliah dan mendapatkan arahan langkah kecil.',
      to: '/curhat',
    },
  ];

  const previewMoods = [
    {
      id: 'baik',
      icon: Sun,
      label: 'Semangat & siap',
      dot: 'bg-semantic-positive',
      note: 'Manfaatkan energi baik ini untuk menuntaskan satu bagian tugas terpenting lewat satu sesi Pomodoro 25 menit.',
    },
    {
      id: 'biasa',
      icon: Cloud,
      label: 'Biasa saja',
      dot: 'bg-semantic-info',
      note: 'Hari yang tenang adalah fondasi konsistensi. Pilih tiga prioritas utama hari ini dan kerjakan bertahap.',
    },
    {
      id: 'stres',
      icon: CloudRain,
      label: 'Kewalahan',
      dot: 'bg-semantic-warning',
      note: 'Tidak perlu menyelesaikan semuanya sekaligus. Pecah tugas terbesar menjadi satu langkah 15 menit atau ceritakan ke Mimi.',
    },
    {
      id: 'lelah',
      icon: Coffee,
      label: 'Butuh rehat',
      dot: 'bg-accent',
      note: 'Tutup laptop sejenak selama 15 menit, lakukan latihan napas 4-7-8, dan penuhi asupan air minum sebelum lanjut.',
    },
  ];

  const studentScenarios = [
    {
      icon: BookOpen,
      image: '/illustrations/scenario-skripsi.jpg',
      category: 'Manajemen skripsi',
      title: 'Menghadapi revisi dan bimbingan',
      desc: 'Saat dosen pembimbing memberi banyak catatan revisi dengan tenggat dekat, pecah pekerjaan ke sesi Pomodoro 25 menit agar fokus tetap terjaga.',
      solution: 'Task Manager & Ruang Fokus',
    },
    {
      icon: Clock,
      image: '/illustrations/scenario-burnout.svg',
      category: 'Pencegahan burnout',
      title: 'Pekan ujian dan kurang tidur',
      desc: 'Ketika begadang berulang mulai menguras konsentrasi, catatan mood harian membantu melihat pola kelelahan dan mengingatkan waktu jeda.',
      solution: 'Mood Tracker & Latihan Napas 4-7-8',
    },
    {
      icon: HeartHandshake,
      image: '/illustrations/scenario-curhat.jpg',
      category: 'Dukungan sebaya',
      title: 'Merantau dan butuh teman cerita',
      desc: 'Saat jauh dari keluarga dan merasa cemas di kosan, Mimi dan forum mahasiswa anonim memberi ruang bercerita tanpa menghakimi.',
      solution: 'Curhat AI & Komunitas Sebaya',
    },
  ];

  const activePreviewMood =
    previewMoods.find((m) => m.id === selectedPreviewMood) || previewMoods[0];

  const handleDemoAccess = (targetPath = '/dashboard') => {
    login();
    navigate(targetPath);
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Header */}
      <header className="sticky top-0 z-50 h-16 bg-paper/95 backdrop-blur-sm border-b border-line">
        <div className="h-full max-w-[1200px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-2">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 min-w-0 shrink"
          >
            <KucingMascot pose="mark" size={32} className="shrink-0" />
            <span className="text-base sm:text-lg font-semibold text-ink tracking-[-0.01em] truncate">
              TemanKampus
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi halaman">
            <a
              href="#fitur"
              className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
            >
              Fitur
            </a>
            <a
              href="#mood-preview"
              className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
            >
              Simulasi mood
            </a>
            <a
              href="#skenario"
              className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
            >
              Skenario
            </a>
            <Link
              to="/premium"
              className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
            >
              Harga Pro
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={openHelpModal}
              aria-label="Bantuan krisis dan layanan konseling 119"
              className="h-9 px-3 rounded-lg bg-calm-surface border border-calm-border text-xs sm:text-sm font-medium text-accent hover:bg-accent/15 transition-colors duration-150 inline-flex items-center gap-1.5 shrink-0"
            >
              <HeartHandshake className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span className="sm:hidden">119</span>
              <span className="hidden sm:inline">Butuh bantuan</span>
            </button>
            <Link
              to="/auth"
              className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150 px-2 py-1 shrink-0"
            >
              Masuk
            </Link>
            <button
              type="button"
              onClick={() => handleDemoAccess('/dashboard')}
              className="btn-primary h-9 px-4 text-sm shrink-0"
            >
              Mulai gratis
            </button>
          </div>
        </div>
      </header>

      {/* Hero — Bold Split-Wave Brand Showcase (Cobalt Blue + Marigold Yellow + Warm Cream) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-6 pb-16 lg:pt-10 lg:pb-20">
        <div className="rounded-3xl overflow-hidden border border-line-strong shadow-float bg-paper grid grid-cols-1 lg:grid-cols-12">
          {/* Left Cobalt Panel with Peeking Mimi + Organic Wave Divider */}
          <div className="lg:col-span-6 relative bg-accent text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[360px] lg:min-h-[460px]">
            <div className="flex items-center justify-between text-xs font-medium text-white/80">
              <span>brand TEMANKAMPUS</span>
              <span className="font-mono px-2.5 py-0.5 rounded-full bg-white/15 text-white">
                MVP · 2026
              </span>
            </div>

            <div className="my-6 flex flex-col items-center text-center">
              <PeekingMimi className="w-52 sm:w-64 -mb-3 relative z-10" eyeColor="#0D47C9" />
              <div className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-none text-paper drop-shadow-sm">
                TemanKampus
              </div>
              <p className="mt-3 text-xs sm:text-sm tracking-[0.22em] uppercase text-white/85 font-semibold">
                AKADEMIK &amp; KESEHATAN MENTAL
              </p>
            </div>

            {/* Quick Interactive Preview Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleDemoAccess('/tasks')}
                className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs sm:text-sm font-medium text-white transition-colors"
              >
                3 tugas aktif
              </button>
              <button
                type="button"
                onClick={() => handleDemoAccess('/focus')}
                className="px-3.5 py-1.5 rounded-full bg-sun text-ink hover:bg-sun-hover text-xs sm:text-sm font-semibold transition-colors"
              >
                25:00 Fokus Pomodoro
              </button>
              <button
                type="button"
                onClick={() => handleDemoAccess('/curhat')}
                className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs sm:text-sm font-medium text-white transition-colors"
              >
                Curhat Mimi AI
              </button>
            </div>

            {/* Organic Wave Divider on Desktop Right Edge */}
            <svg
              viewBox="0 0 60 460"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden lg:block absolute top-0 -right-[1px] h-full w-12 pointer-events-none"
            >
              <path
                d="M60,0 L60,460 L20,460 C55,360 -5,260 28,160 C48,95 10,40 32,0 Z"
                fill="#FFFBF2"
              />
            </svg>
          </div>

          {/* Right Warm Cream Panel with Two-Tone Display Headline */}
          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-paper relative overflow-hidden">
            <div className="space-y-5 relative z-10">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent">
                PENDAMPING MAHASISWA INDONESIA
              </p>

              <h1 className="font-display text-4xl sm:text-[48px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em]">
                <span className="block text-accent">Kuliah Lebih Tenang</span>
                <span className="block text-sun">Tugas Tetap Teratur</span>
              </h1>

              <p className="text-base sm:text-lg leading-[1.65] text-ink-secondary max-w-[32rem]">
                Satu ruang kerja ceria untuk menyusun tenggat kuliah, memantau mood harian, menjaga sesi fokus Pomodoro, dan bercerita bersama Mimi AI.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleDemoAccess('/dashboard')}
                  className="btn-primary h-12 px-6 text-base rounded-xl font-semibold"
                >
                  <span>Mulai tanpa daftar</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoAccess('/mood')}
                  className="h-12 px-6 text-base rounded-xl font-semibold bg-sun text-ink hover:bg-sun-hover transition-colors inline-flex items-center justify-center gap-2"
                >
                  Cek mood hari ini
                </button>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-line flex flex-wrap items-center gap-4 text-sm text-ink-muted relative z-10">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <ShieldCheck className="w-4 h-4 text-accent" strokeWidth={2} />
                Gratis tanpa wajib daftar
              </span>
              <span className="font-mono text-xs tabular">4 modul terintegrasi</span>
              <span className="font-mono text-xs tabular">Pro mulai Rp 15k</span>
            </div>
          </div>
        </div>

        <ClinicalDisclaimerBanner className="mt-8" />
      </section>

      {/* Features */}
      <section id="fitur" className="border-t border-line bg-paper-card py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-accent mb-2">Fitur inti</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ink leading-[1.15]">
              Satu tempat untuk akademik dan kesehatan mental
            </h2>
            <p className="text-base text-ink-secondary mt-3 leading-relaxed">
              Tanpa perlu berpindah-pindah aplikasi. Tugas kuliah, refleksi emosi, dan waktu fokus saling terhubung.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <button
                  key={f.num}
                  type="button"
                  onClick={() => handleDemoAccess(f.to)}
                  className="text-left p-5 rounded-2xl bg-paper border border-line hover:border-line-strong hover:shadow-subtle transition-all duration-150 flex flex-col justify-between gap-5 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-paper-card border border-line flex items-center justify-center">
                        <Icon className="w-5 h-5 text-accent" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-xs text-ink-muted tabular">
                        {f.num}
                      </span>
                    </div>

                    <FeatureMicroVisual type={f.visualType} />

                    <h3 className="text-lg font-semibold text-ink mb-2">{f.title}</h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">{f.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:underline underline-offset-4">
                    Buka modul
                    <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Mood Preview */}
      <section id="mood-preview" className="border-t border-line py-20">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          <div className="surface-card p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 space-y-3">
                <p className="text-sm font-semibold text-accent">Simulasi check-in</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-ink leading-tight">
                  Bagaimana kondisi kuliahmu hari ini?
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  Pilih salah satu kondisi di samping untuk melihat contoh arahan harian dari TemanKampus.
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <KucingMascot pose="happy" size={64} />
                  <p className="text-sm text-ink-secondary">
                    Mimi menyesuaikan saran belajar sesuai energimu hari ini.
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {previewMoods.map((m) => {
                    const Icon = m.icon;
                    const isSelected = selectedPreviewMood === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedPreviewMood(m.id)}
                        className={`h-12 px-4 rounded-xl border text-sm font-medium flex items-center gap-2.5 transition-colors duration-150 active:scale-[0.98] ${
                          isSelected
                            ? 'bg-accent text-paper-card border-accent shadow-subtle'
                            : 'bg-paper text-ink border-line hover:bg-paper-raised'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-paper-card' : 'text-ink-muted'
                          }`}
                          strokeWidth={1.75}
                        />
                        <span className="truncate">{m.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 rounded-xl bg-paper-raised/70 border border-line">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${activePreviewMood.dot}`} />
                    <span className="text-sm font-semibold text-ink">
                      Saran untuk kondisi {activePreviewMood.label.toLowerCase()}
                    </span>
                  </div>
                  <p className="text-base text-ink-secondary leading-relaxed">
                    {activePreviewMood.note}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    onClick={() => handleDemoAccess('/mood')}
                    className="text-base font-medium text-accent hover:underline underline-offset-4 inline-flex items-center gap-1.5"
                  >
                    <span>Buka Mood Tracker lengkap</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Scenarios with Custom Editorial Illustrations */}
      <section id="skenario" className="border-t border-line bg-paper-card py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-accent mb-2">Skenario nyata</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ink leading-[1.15]">
              Dirancang untuk ritme kehidupan perkuliahan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studentScenarios.map((sc) => {
              const Icon = sc.icon;
              return (
                <article
                  key={sc.title}
                  className="rounded-2xl bg-paper border border-line overflow-hidden flex flex-col justify-between shadow-subtle"
                >
                  <div>
                    <div className="aspect-[16/10] w-full bg-paper-raised overflow-hidden border-b border-line">
                      <img
                        src={sc.image}
                        alt={sc.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                          {sc.category}
                        </span>
                        <Icon className="w-4 h-4 text-ink-muted" strokeWidth={1.75} />
                      </div>
                      <h3 className="text-lg font-semibold text-ink mb-2">{sc.title}</h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">{sc.desc}</p>
                    </div>
                  </div>
                  <div className="px-6 py-4 border-t border-line bg-paper-card/60">
                    <p className="text-xs text-ink-muted">Fitur terkait</p>
                    <p className="text-sm font-semibold text-ink mt-0.5">{sc.solution}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-line py-20">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-calm-surface border border-calm-border text-ink p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-lg space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.015em] leading-[1.15] text-ink">
                Mulai atur semester ini dengan lebih tenang
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed">
                Coba gratis seluruh fitur dasar, atau upgrade ke Pro mulai Rp 15.000/bulan dengan pembayaran Midtrans instan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => handleDemoAccess('/dashboard')}
                className="btn-primary h-11 px-6 text-base"
              >
                <span>Buka dashboard</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <Link
                to="/premium"
                className="btn-secondary h-11 px-5 text-base bg-paper-card"
              >
                Lihat Paket Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line py-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-ink-muted">
          <div className="flex items-center gap-2.5">
            <KucingMascot pose="mark" size={26} />
            <span className="font-semibold text-ink">TemanKampus</span>
            <span>· Prototipe MVP</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {[
              { path: '/dashboard', label: 'Beranda' },
              { path: '/tasks', label: 'Tugas' },
              { path: '/mood', label: 'Mood' },
              { path: '/curhat', label: 'Mimi AI' },
              { path: '/community', label: 'Komunitas' },
              { path: '/premium', label: 'Paket Pro' },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="hover:text-ink transition-colors duration-150"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openPrivacyModal}
              className="hover:text-ink transition-colors duration-150"
            >
              Privasi & hapus data
            </button>
            <button
              type="button"
              onClick={openHelpModal}
              className="text-accent font-medium hover:underline underline-offset-2"
            >
              Bantuan darurat 119
            </button>
          </div>
          <span className="font-mono text-xs tabular">© {new Date().getFullYear()} TemanKampus</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
