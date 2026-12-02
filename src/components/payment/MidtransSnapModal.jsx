import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  ShieldCheck,
  QrCode,
  Wallet,
  Building2,
  Copy,
  Check,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Lock,
  Loader2,
  Receipt,
} from 'lucide-react';
import {
  generateMidtransOrderId,
  generateVirtualAccountNumber,
  formatRupiah,
  loadMidtransSnapScript,
  requestMidtransTransaction,
} from '../../utils/midtrans';

const CHANNEL_ICON = {
  qris: QrCode,
  ewallet: Wallet,
  va: Building2,
};

/**
 * Visual QR Code SVG deterministik untuk simulasi QRIS Midtrans.
 */
const SimulatedQrisSvg = ({ orderId }) => {
  const cells = useMemo(() => {
    const size = 15;
    let seed = 0;
    for (let i = 0; i < orderId.length; i++) {
      seed = (seed * 31 + orderId.charCodeAt(i)) % 100000;
    }
    const grid = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isTopLeft = r < 4 && c < 4;
        const isTopRight = r < 4 && c >= size - 4;
        const isBottomLeft = r >= size - 4 && c < 4;
        if (isTopLeft || isTopRight || isBottomLeft) {
          const lr = r < 4 ? r : r - (size - 4);
          const lc = c < 4 ? c : c - (size - 4);
          const border = lr === 0 || lr === 3 || lc === 0 || lc === 3;
          const inner = (lr === 1 || lr === 2) && (lc === 1 || lc === 2) && (lr === lc || lr === 1);
          if (border || inner) grid.push({ r, c });
        } else {
          const val = (seed + r * 17 + c * 29 + r * c * 7) % 11;
          if (val % 2 === 0 || val === 3) grid.push({ r, c });
        }
      }
    }
    return grid;
  }, [orderId]);

  return (
    <svg
      viewBox="0 0 150 150"
      className="w-44 h-44 mx-auto rounded-xl bg-white p-3 border border-line-strong shadow-subtle"
      role="img"
      aria-label={`QRIS Midtrans untuk pesanan ${orderId}`}
    >
      {cells.map(({ r, c }, idx) => (
        <rect
          key={idx}
          x={c * 10}
          y={r * 10}
          width={9}
          height={9}
          rx={1.5}
          fill="#222926"
        />
      ))}
    </svg>
  );
};

const MidtransSnapModal = ({
  isOpen,
  onClose,
  plan,
  paymentMethods,
  user,
  onPaymentSuccess,
}) => {
  const [selectedMethodId, setSelectedMethodId] = useState('qris');
  const [step, setStep] = useState('select'); // 'select' | 'loading' | 'instruction' | 'processing' | 'success'
  const [orderId, setOrderId] = useState('');
  const [countdown, setCountdown] = useState(15 * 60);
  const [copied, setCopied] = useState(false);
  const [snapModeLabel, setSnapModeLabel] = useState('Midtrans Sandbox');
  const [paidAt, setPaidAt] = useState('');

  const allMethods = useMemo(
    () => paymentMethods.flatMap((g) => g.items),
    [paymentMethods]
  );

  const selectedMethod =
    allMethods.find((m) => m.id === selectedMethodId) || allMethods[0];

  const totalAmount = (plan?.price || 0) + (selectedMethod?.fee || 0);

  useEffect(() => {
    if (isOpen && plan) {
      setOrderId(generateMidtransOrderId(plan.id));
      setStep('select');
      setCountdown(15 * 60);
      setCopied(false);
      setSnapModeLabel('Midtrans Sandbox');
      setPaidAt('');
    }
  }, [isOpen, plan]);

  useEffect(() => {
    if (!isOpen || step !== 'instruction') return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !plan) return null;

  const minutesStr = String(Math.floor(countdown / 60)).padStart(2, '0');
  const secondsStr = String(countdown % 60).padStart(2, '0');
  const vaNumber = generateVirtualAccountNumber(
    selectedMethod?.vaPrefix || '39012',
    orderId
  );

  const handleContinueToMidtrans = async () => {
    setStep('loading');

    const [snapLoaded, tx] = await Promise.all([
      loadMidtransSnapScript(),
      requestMidtransTransaction({
        orderId,
        planId: plan.id,
        planName: plan.name,
        amount: totalAmount,
        enabledPayments: selectedMethod?.midtransChannel
          ? [selectedMethod.midtransChannel]
          : [],
        customer: {
          name: user?.name || 'Mahasiswa TemanKampus',
          email: user?.email || 'mahasiswa@temankampus.id',
        },
      }),
    ]);

    if (tx.mode === 'snap' && tx.token && snapLoaded && window.snap) {
      setSnapModeLabel('Midtrans Snap Live Sandbox');
      window.snap.pay(tx.token, {
        onSuccess: () => {
          setPaidAt(new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
          onPaymentSuccess?.({ orderId: tx.orderId, method: selectedMethod.shortName });
          setStep('success');
        },
        onPending: () => {
          setStep('instruction');
        },
        onError: () => {
          setStep('instruction');
        },
        onClose: () => {
          setStep('select');
        },
      });
      return;
    }

    // Fallback mulus ke Midtrans Snap Interactive Simulator
    setSnapModeLabel('Midtrans Snap Sandbox');
    setStep('instruction');
  };

  const handleSimulateSettlement = () => {
    setStep('processing');
    setTimeout(() => {
      setPaidAt(
        new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
      onPaymentSuccess?.({ orderId, method: selectedMethod.shortName });
      setStep('success');
    }, 900);
  };

  const handleCopyVa = () => {
    navigator.clipboard?.writeText(vaNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="midtrans-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-paper-card rounded-2xl max-w-lg w-full border border-line-strong shadow-float overflow-hidden animate-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Midtrans Snap Branded Header */}
        <div className="bg-[#0F2C4C] text-white px-6 py-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-sm tracking-tight">
                <ShieldCheck className="w-4 h-4 text-[#4ECDC4]" strokeWidth={2} />
                midtrans
              </span>
              <span className="text-[12px] px-2 py-0.5 rounded bg-white/15 text-white/90 font-mono">
                {snapModeLabel}
              </span>
            </div>
            <h3
              id="midtrans-modal-title"
              className="text-base font-semibold text-white mt-1 truncate"
            >
              {plan.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pembayaran Midtrans"
            className="w-9 h-9 rounded-lg text-white/80 hover:text-white hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Order Summary Bar */}
        {step !== 'success' && (
          <div className="px-6 py-3.5 bg-paper-raised/70 border-b border-line flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-ink-muted">Total Pembayaran</p>
              <p className="font-mono text-xl font-semibold text-ink tabular">
                {formatRupiah(totalAmount)}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-xs text-ink-muted">Order ID</p>
              <p className="font-mono text-xs font-medium text-ink tabular">
                {orderId}
              </p>
            </div>
          </div>
        )}

        {/* Step 1: Select Payment Method */}
        {step === 'select' && (
          <div className="p-6 space-y-5">
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {paymentMethods.map((group) => (
                <div key={group.category} className="space-y-2">
                  <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide">
                    {group.category}
                  </p>
                  <div className="space-y-2">
                    {group.items.map((method) => {
                      const active = selectedMethodId === method.id;
                      const Icon = CHANNEL_ICON[method.type] || Wallet;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedMethodId(method.id)}
                          className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors duration-150 ${
                            active
                              ? 'bg-calm-surface border-accent text-ink font-medium shadow-subtle'
                              : 'bg-paper-card border-line text-ink-secondary hover:bg-paper-raised/60'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-accent text-paper-card'
                                  : 'bg-paper-raised text-ink-secondary'
                              }`}
                            >
                              <Icon className="w-4 h-4" strokeWidth={1.75} />
                            </span>
                            <span className="text-sm truncate">{method.name}</span>
                          </div>
                          <span className="font-mono text-xs text-ink-muted tabular shrink-0">
                            {method.fee === 0 ? 'Gratis' : `+${formatRupiah(method.fee)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={handleContinueToMidtrans}
                className="btn-primary w-full h-11 text-base"
              >
                <Lock className="w-4 h-4" strokeWidth={1.75} />
                <span>Lanjut ke Midtrans ({formatRupiah(totalAmount)})</span>
              </button>
              <p className="text-xs text-ink-muted text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" strokeWidth={1.75} />
                Transaksi diproses aman melalui Midtrans Payment Gateway (Sandbox)
              </p>
            </div>
          </div>
        )}

        {/* Loading Snap Token */}
        {step === 'loading' && (
          <div className="p-10 text-center space-y-3">
            <Loader2 className="w-9 h-9 text-accent animate-spin mx-auto" />
            <p className="text-base font-medium text-ink">
              Menghubungkan ke Midtrans Snap...
            </p>
            <p className="text-sm text-ink-secondary">
              Menyiapkan kanal {selectedMethod.shortName} untuk pesanan {orderId}
            </p>
          </div>
        )}

        {/* Step 2: Midtrans Payment Instruction */}
        {step === 'instruction' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep('select')}
                className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-ink"
              >
                <ArrowLeft className="w-4 h-4" />
                Ganti metode
              </button>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md bg-semantic-warning-soft text-semantic-warning font-medium tabular">
                <Clock className="w-3.5 h-3.5" />
                Bayar dalam {minutesStr}:{secondsStr}
              </span>
            </div>

            {selectedMethod.type === 'qris' && (
              <div className="p-5 rounded-xl bg-paper border border-line text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper-card border border-line text-xs font-semibold text-ink">
                  QRIS · Midtrans Sandbox
                </div>
                <SimulatedQrisSvg orderId={orderId} />
                <p className="text-sm text-ink-secondary">
                  Scan QRIS menggunakan GoPay, OVO, DANA, ShopeePay, atau Mobile Banking.
                </p>
              </div>
            )}

            {selectedMethod.type === 'va' && (
              <div className="p-5 rounded-xl bg-paper border border-line space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">
                    {selectedMethod.name}
                  </span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-accent-soft text-accent font-medium">
                    Midtrans VA
                  </span>
                </div>
                <div className="p-3.5 rounded-lg bg-paper-card border border-line-strong flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-ink-muted">Nomor Virtual Account</p>
                    <p className="font-mono text-lg font-semibold text-ink tracking-wider tabular mt-0.5">
                      {vaNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyVa}
                    className="btn-secondary h-9 px-3 text-xs shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-semantic-positive" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Salin
                      </>
                    )}
                  </button>
                </div>
                <ol className="text-sm text-ink-secondary space-y-1.5 list-decimal list-inside">
                  <li>Buka aplikasi m-Banking {selectedMethod.bankCode} kamu.</li>
                  <li>Pilih menu Transfer → Virtual Account, lalu tempel nomor di atas.</li>
                  <li>Konfirmasi nominal {formatRupiah(totalAmount)} atas nama TemanKampus.</li>
                </ol>
              </div>
            )}

            {selectedMethod.type === 'ewallet' && (
              <div className="p-5 rounded-xl bg-paper border border-line space-y-3 text-center">
                <div className="w-12 h-12 rounded-xl bg-calm-surface border border-calm-border text-accent flex items-center justify-center mx-auto">
                  <Wallet className="w-6 h-6" strokeWidth={1.75} />
                </div>
                <h4 className="text-base font-semibold text-ink">
                  Bayar Instan dengan {selectedMethod.shortName}
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Konfirmasi pembayaran sebesar{' '}
                  <strong className="text-ink">{formatRupiah(totalAmount)}</strong>{' '}
                  melalui aplikasi {selectedMethod.shortName} yang terhubung dengan Midtrans.
                </p>
              </div>
            )}

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleSimulateSettlement}
                className="btn-primary w-full h-11 text-base"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simulasikan Pembayaran Berhasil (Settlement)</span>
              </button>
              <p className="text-xs text-ink-muted text-center">
                Mode Midtrans Sandbox — tidak ada saldo asli yang terpotong.
              </p>
            </div>
          </div>
        )}

        {/* Processing Settlement */}
        {step === 'processing' && (
          <div className="p-10 text-center space-y-3">
            <Loader2 className="w-9 h-9 text-accent animate-spin mx-auto" />
            <p className="text-base font-medium text-ink">
              Memverifikasi status settlement Midtrans...
            </p>
            <p className="text-sm text-ink-secondary">
              Mohon tunggu sebentar, paket Pro sedang diaktifkan.
            </p>
          </div>
        )}

        {/* Step 3: Success Receipt */}
        {step === 'success' && (
          <div className="p-7 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-semantic-positive-soft text-semantic-positive flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" strokeWidth={1.75} />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-semantic-positive-soft text-semantic-positive font-medium">
                STATUS: SETTLEMENT
              </span>
              <h4 className="text-xl font-semibold text-ink mt-2">
                Pembayaran Midtrans Berhasil
              </h4>
              <p className="text-sm text-ink-secondary mt-1">
                Akun TemanKampus Pro kamu kini sudah aktif sepenuhnya.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-paper border border-line text-left space-y-2 text-sm">
              <div className="flex items-center gap-2 font-medium text-ink pb-2 border-b border-line">
                <Receipt className="w-4 h-4 text-accent" />
                Ringkasan Transaksi Midtrans
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Order ID</span>
                <span className="font-mono text-ink">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Paket</span>
                <span className="text-ink font-medium">{plan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Metode</span>
                <span className="text-ink">{selectedMethod.shortName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Total Dibayar</span>
                <span className="font-mono font-semibold text-accent">
                  {formatRupiah(totalAmount)}
                </span>
              </div>
              {paidAt && (
                <div className="flex justify-between">
                  <span className="text-ink-muted">Waktu</span>
                  <span className="font-mono text-ink">{paidAt} WIB</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="btn-primary w-full h-11 text-base"
            >
              Mulai Gunakan TemanKampus Pro
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MidtransSnapModal;
