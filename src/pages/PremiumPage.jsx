import React, { useState } from 'react';
import {
  Check,
  X,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Wallet,
  Building2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import plansData from '../mock-data/plans.json';
import MidtransSnapModal from '../components/payment/MidtransSnapModal';

const MIDTRANS_CHANNELS = [
  { label: 'QRIS Instan', icon: QrCode },
  { label: 'GoPay', icon: Wallet },
  { label: 'ShopeePay', icon: Wallet },
  { label: 'DANA', icon: Wallet },
  { label: 'BCA VA', icon: Building2 },
  { label: 'Mandiri VA', icon: Building2 },
  { label: 'BNI VA', icon: Building2 },
];

const PremiumPage = () => {
  const { user, upgradeToPremium, setUser } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState('pro_monthly');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);

  const plans = plansData.plans;
  const paymentMethods = plansData.paymentMethods;

  const activePlanObj = plans.find((p) => p.id === selectedPlan) || plans[1];

  const handleOpenPayment = (planId) => {
    setSelectedPlan(planId);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (txInfo) => {
    upgradeToPremium();
    setLastTransaction(txInfo);
  };

  const handleResetFree = () => {
    setUser((prev) => ({ ...prev, isPremium: false }));
    setLastTransaction(null);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Visual Hero Banner */}
      <section className="surface-calm p-6 sm:p-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper-card border border-calm-border text-xs font-medium text-accent">
              <Sparkles className="w-4 h-4" strokeWidth={1.75} />
              <span>Tarif khusus mahasiswa · Mulai Rp 7.500 / bulan</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ink leading-tight">
              Paket TemanKampus Pro
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed max-w-2xl">
              Paket bulanan kini lebih terjangkau hanya <strong className="text-ink">Rp 15.000/bulan</strong>. Nikmati curhat Mimi AI tanpa batas kuota harian, seluruh suara latar ruang fokus, dan ekspor laporan mood PDF.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3 text-sm text-ink-secondary">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <ShieldCheck className="w-4 h-4 text-accent" strokeWidth={1.75} />
                Pembayaran instan via Midtrans
              </span>
              <span className="text-ink-muted">·</span>
              <span>Aktivasi otomatis tanpa ribet</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-calm-border bg-paper-card shadow-subtle">
              <img
                src="/illustrations/premium-pro.svg"
                alt="Ilustrasi TemanKampus Pro bersama maskot Mimi"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Active Pro Banner */}
      {user?.isPremium && (
        <div className="p-5 surface-calm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-6 h-6 text-accent shrink-0 mt-0.5"
              strokeWidth={1.75}
            />
            <div>
              <p className="text-base font-semibold text-ink">
                Akun aktif sebagai TemanKampus Pro
              </p>
              <p className="text-sm text-ink-secondary mt-0.5">
                Seluruh fitur akademik dan kesehatan mental tersedia tanpa batas kuota.
                {lastTransaction?.orderId && (
                  <span className="ml-1.5 font-mono text-xs text-accent">
                    (Midtrans Order: {lastTransaction.orderId})
                  </span>
                )}
              </p>
            </div>
          </div>
          <button
            onClick={handleResetFree}
            className="btn-secondary h-9 px-3.5 text-sm shrink-0"
          >
            Reset ke paket bebas (demo)
          </button>
        </div>
      )}

      {/* Plans Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => {
          const isCurrentActive =
            (!user?.isPremium && plan.id === 'free') ||
            (user?.isPremium &&
              (plan.id === 'pro_monthly' || plan.id === 'pro_semester'));
          const isRecommended = plan.id === 'pro_monthly';

          return (
            <div
              key={plan.id}
              className={`p-6 sm:p-7 rounded-2xl bg-paper-card flex flex-col justify-between border transition-shadow duration-150 ${
                isRecommended
                  ? 'border-accent ring-1 ring-accent/20 shadow-float'
                  : 'border-line shadow-subtle'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-sm font-semibold text-ink">
                    {plan.name}
                  </span>
                  {plan.badge && (
                    <span
                      className={`font-mono text-xs px-2.5 py-0.5 rounded-md shrink-0 ${
                        isRecommended
                          ? 'bg-accent-soft text-accent font-medium'
                          : 'bg-paper-raised text-ink-secondary font-medium'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline flex-wrap gap-1.5">
                  <span className="font-mono text-3xl sm:text-[34px] font-semibold text-ink tabular">
                    {plan.priceFormatted}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-sm text-ink-muted">/ {plan.billingCycle}</span>
                  )}
                </div>

                <p className="text-sm text-ink-secondary mt-3 leading-relaxed min-h-[44px]">
                  {plan.tagline}
                </p>

                <div className="mt-5 pt-5 border-t border-line">
                  <ul className="space-y-3 text-sm">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-ink">
                        <Check
                          className="w-4 h-4 text-accent shrink-0 mt-1"
                          strokeWidth={2}
                        />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                    {plan.unavailableFeatures?.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-ink-muted"
                      >
                        <X className="w-4 h-4 shrink-0 mt-1" strokeWidth={1.75} />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-line">
                {isCurrentActive ? (
                  <button
                    disabled
                    className="w-full h-11 rounded-xl bg-paper-raised border border-line text-sm font-medium text-ink-muted cursor-default"
                  >
                    Paket aktif saat ini
                  </button>
                ) : (
                  <button
                    onClick={() => handleOpenPayment(plan.id)}
                    className={`w-full h-11 rounded-xl text-sm font-medium ${
                      isRecommended ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    {plan.ctaText}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Midtrans Payment Gateway Strip */}
      <section className="surface-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-[#0F2C4C] text-white inline-flex items-center gap-2 font-semibold text-sm shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#4ECDC4]" strokeWidth={2} />
              <span>midtrans</span>
            </div>
            <div>
              <h2 className="text-base font-semibold text-ink">
                Pembayaran Aman Terintegrasi Midtrans Snap
              </h2>
              <p className="text-sm text-ink-secondary">
                Pilih QRIS, E-Wallet, atau Virtual Account bank favoritmu dengan verifikasi otomatis.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-calm-surface border border-calm-border text-accent font-medium self-start sm:self-center shrink-0">
            Sandbox & Production Ready
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-line">
          {MIDTRANS_CHANNELS.map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-paper border border-line text-sm font-medium text-ink"
            >
              <Icon className="w-4 h-4 text-accent" strokeWidth={1.75} />
              {label}
            </span>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="surface-card overflow-hidden">
        <div className="px-6 py-4 border-b border-line">
          <h2 className="text-base font-semibold text-ink">Perbandingan fitur paket</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-line bg-paper-raised/50 text-ink-secondary">
                <th className="py-3.5 px-6 font-semibold">Fitur platform</th>
                <th className="py-3.5 px-6 font-semibold">Mahasiswa Bebas</th>
                <th className="py-3.5 px-6 font-semibold text-accent">TemanKampus Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Sesi curhat AI Mimi', '10 pesan / hari', 'Tanpa batas kuota 24/7'],
                ['Laporan & riwayat emosi', 'Riwayat 7 hari', 'Analisis bulanan & ekspor PDF'],
                ['Audio ambience ruang fokus', 'Hujan kampus standar', 'Semua suara latar lengkap'],
                ['Daftar & arsip tugas', 'Maksimal 30 tugas aktif', 'Tanpa batas'],
                ['Dukungan bantuan konseling', 'Hotline standar', 'Prioritas rujukan kampus'],
                ['Metode pembayaran', 'Gratis selamanya', 'Midtrans (QRIS, E-Wallet, VA)'],
              ].map(([feat, free, pro]) => (
                <tr key={feat} className="hover:bg-paper-raised/30 transition-colors">
                  <td className="py-4 px-6 font-medium text-ink">{feat}</td>
                  <td className="py-4 px-6 text-ink-secondary">{free}</td>
                  <td className="py-4 px-6 font-medium text-ink">{pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Midtrans Snap Checkout Modal */}
      <MidtransSnapModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        plan={activePlanObj}
        paymentMethods={paymentMethods}
        user={user}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default PremiumPage;
