import React, { useState } from 'react';
import { Check, X, CheckCircle2, Lock, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import plansData from '../mock-data/plans.json';
import MidtransSnapModal from '../components/payment/MidtransSnapModal';
import PageBanner from '../components/layout/PageBanner';
import {
  generateMidtransOrderId,
  loadMidtransSnapScript,
  requestMidtransTransaction,
} from '../utils/midtrans';

const SUPPORTED_CHANNELS = [
  'QRIS',
  'GoPay',
  'ShopeePay',
  'DANA',
  'BCA VA',
  'Mandiri VA',
  'BNI VA',
];

const PremiumPage = () => {
  const { user, upgradeToPremium, setUser } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState('pro_monthly');
  const [loadingPlanId, setLoadingPlanId] = useState(null);
  const [isFallbackModalOpen, setIsFallbackModalOpen] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);
  const [paymentNotice, setPaymentNotice] = useState('');

  const plans = plansData.plans;
  const paymentMethods = plansData.paymentMethods;

  const activePlanObj = plans.find((p) => p.id === selectedPlan) || plans[1];

  const handlePaymentSuccess = (txInfo) => {
    upgradeToPremium();
    setLastTransaction(txInfo);
    setPaymentNotice('');
  };

  /**
   * Langsung panggil Midtrans Snap resmi jika env key tersedia.
   * Jika belum dikonfigurasi (mode lokal), tampilkan modal checkout fallback yang bersih.
   */
  const handleStartCheckout = async (plan) => {
    setSelectedPlan(plan.id);
    setPaymentNotice('');
    setLoadingPlanId(plan.id);

    const orderId = generateMidtransOrderId(plan.id);

    try {
      const [snapLoaded, tx] = await Promise.all([
        loadMidtransSnapScript(),
        requestMidtransTransaction({
          orderId,
          planId: plan.id,
          planName: plan.name,
          amount: plan.price,
          customer: {
            name: user?.name || 'Mahasiswa TemanKampus',
            email: user?.email || 'mahasiswa@temankampus.id',
          },
        }),
      ]);

      setLoadingPlanId(null);

      if (tx.mode === 'snap' && tx.token && snapLoaded && window.snap) {
        window.snap.pay(tx.token, {
          onSuccess: (result) => {
            handlePaymentSuccess({
              orderId: result?.order_id || tx.orderId,
              method: result?.payment_type || 'Midtrans',
            });
          },
          onPending: (result) => {
            setPaymentNotice(
              `Menunggu pembayaran untuk Order ${result?.order_id || tx.orderId}. Selesaikan pembayaran di kanal yang kamu pilih.`
            );
          },
          onError: () => {
            setPaymentNotice('Pembayaran gagal diproses. Silakan coba lagi.');
          },
          onClose: () => {
            // User menutup popup Snap sebelum membayar
          },
        });
        return;
      }

      // Fallback bersih saat env key Midtrans belum dipasang
      setIsFallbackModalOpen(true);
    } catch {
      setLoadingPlanId(null);
      setIsFallbackModalOpen(true);
    }
  };

  const handleResetFree = () => {
    setUser((prev) => ({ ...prev, isPremium: false }));
    setLastTransaction(null);
    setPaymentNotice('');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Airy Editorial Pro Hero Banner */}
      <PageBanner
        eyebrow="PAKET PRO · MULAI RP 7.500 / BULAN"
        titleLead="TemanKampus Pro"
        titleAccent="Rp 15.000"
        description="Paket bulanan kini lebih ramah di kantong mahasiswa. Nikmati curhat Mimi AI tanpa batas kuota harian, seluruh suara latar ruang fokus, dan ekspor laporan mood PDF."
        showMimi
      />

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
                    (Order: {lastTransaction.orderId})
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

      {/* Pending / Error Notice from Midtrans Snap */}
      {paymentNotice && (
        <div className="p-4 rounded-2xl bg-sun-soft border border-sun/40 text-sm text-ink">
          {paymentNotice}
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
          const isLoading = loadingPlanId === plan.id;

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
                    onClick={() => handleStartCheckout(plan)}
                    disabled={isLoading}
                    className={`w-full h-11 rounded-xl text-sm font-medium ${
                      isRecommended ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Membuka Midtrans...</span>
                      </>
                    ) : (
                      plan.ctaText
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Clean Minimal Payment Info Bar */}
      <section className="surface-card px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm text-ink-secondary">
          <Lock className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} />
          <span>
            Pembayaran diproses melalui <strong className="text-ink font-semibold">Midtrans Snap</strong>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {SUPPORTED_CHANNELS.map((ch) => (
            <span
              key={ch}
              className="px-2.5 py-1 rounded-lg bg-paper border border-line text-xs font-medium text-ink-secondary"
            >
              {ch}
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

      {/* Clean Fallback Checkout Modal (only shown if Midtrans Sandbox env keys are not yet configured) */}
      <MidtransSnapModal
        isOpen={isFallbackModalOpen}
        onClose={() => setIsFallbackModalOpen(false)}
        plan={activePlanObj}
        paymentMethods={paymentMethods}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default PremiumPage;
