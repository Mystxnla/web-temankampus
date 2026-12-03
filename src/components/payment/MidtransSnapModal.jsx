import React, { useState, useEffect, useMemo } from 'react';
import { X, CheckCircle2, Lock, Loader2, Copy, Check } from 'lucide-react';
import {
  generateMidtransOrderId,
  generateVirtualAccountNumber,
  formatRupiah,
} from '../../utils/midtrans';

/**
 * Fallback Checkout Modal — hanya tampil bila env key Midtrans Sandbox belum diisi.
 * Jika MIDTRANS_SERVER_KEY & VITE_MIDTRANS_CLIENT_KEY aktif, PremiumPage langsung
 * membuka popup resmi Midtrans Snap (window.snap.pay) tanpa modal ini.
 */
const MidtransSnapModal = ({
  isOpen,
  onClose,
  plan,
  paymentMethods,
  onPaymentSuccess,
}) => {
  const [selectedMethodId, setSelectedMethodId] = useState('qris');
  const [status, setStatus] = useState('idle'); // 'idle' | 'processing' | 'success'
  const [orderId, setOrderId] = useState('');
  const [copied, setCopied] = useState(false);

  const allMethods = useMemo(
    () => paymentMethods.flatMap((g) => g.items),
    [paymentMethods]
  );

  const selectedMethod =
    allMethods.find((m) => m.id === selectedMethodId) || allMethods[0];
  const totalAmount = (plan?.price || 0) + (selectedMethod?.fee || 0);
  const vaNumber = generateVirtualAccountNumber(
    selectedMethod?.vaPrefix || '39012',
    orderId
  );

  useEffect(() => {
    if (isOpen && plan) {
      setOrderId(generateMidtransOrderId(plan.id));
      setStatus('idle');
      setCopied(false);
    }
  }, [isOpen, plan]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !plan) return null;

  const handleConfirm = () => {
    setStatus('processing');
    setTimeout(() => {
      onPaymentSuccess?.({ orderId, method: selectedMethod.shortName });
      setStatus('success');
    }, 700);
  };

  const handleCopyVa = () => {
    navigator.clipboard?.writeText(vaNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-paper-card rounded-2xl max-w-md w-full border border-line-strong shadow-float overflow-hidden animate-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Editorial Header */}
        <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-ink-muted font-mono">
              Midtrans Sandbox · {orderId}
            </p>
            <h3 id="checkout-modal-title" className="text-base font-semibold text-ink mt-0.5">
              {plan.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="w-8 h-8 rounded-lg text-ink-muted hover:text-ink hover:bg-paper-raised flex items-center justify-center"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {status === 'success' ? (
          <div className="p-7 text-center space-y-4">
            <CheckCircle2 className="w-11 h-11 text-semantic-positive mx-auto" strokeWidth={1.75} />
            <div>
              <h4 className="text-lg font-semibold text-ink">Pembayaran berhasil</h4>
              <p className="text-sm text-ink-secondary mt-1">
                Paket <strong>{plan.name}</strong> kini aktif pada akunmu.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-paper border border-line text-left text-xs space-y-1.5 font-mono text-ink-secondary">
              <div className="flex justify-between">
                <span>Order ID</span>
                <span className="text-ink">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span>Metode</span>
                <span className="text-ink">{selectedMethod.shortName}</span>
              </div>
              <div className="flex justify-between">
                <span>Total</span>
                <span className="text-accent font-semibold">{formatRupiah(totalAmount)}</span>
              </div>
            </div>
            <button type="button" onClick={onClose} className="btn-primary w-full h-11">
              Selesai
            </button>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Total */}
            <div className="p-4 rounded-xl bg-paper border border-line flex items-center justify-between">
              <div>
                <p className="text-xs text-ink-muted">Total bayar</p>
                <p className="font-mono text-xl font-semibold text-ink tabular mt-0.5">
                  {formatRupiah(totalAmount)}
                </p>
              </div>
              <span className="text-xs text-ink-muted">{plan.billingCycle}</span>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {paymentMethods.map((group) => (
                <div key={group.category} className="space-y-1.5">
                  <p className="text-xs font-medium text-ink-muted">{group.category}</p>
                  {group.items.map((method) => {
                    const active = selectedMethodId === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setSelectedMethodId(method.id)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between text-sm transition-colors ${
                          active
                            ? 'bg-calm-surface border-accent text-ink font-medium'
                            : 'bg-paper-card border-line text-ink-secondary hover:bg-paper-raised/60'
                        }`}
                      >
                        <span className="truncate">{method.name}</span>
                        <span className="font-mono text-xs text-ink-muted tabular shrink-0 ml-2">
                          {method.fee === 0 ? 'Gratis' : `+${formatRupiah(method.fee)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* VA Number Preview when VA is selected */}
            {selectedMethod.type === 'va' && (
              <div className="px-3.5 py-2.5 rounded-xl bg-paper border border-line flex items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-ink-muted block">Virtual Account ({selectedMethod.bankCode})</span>
                  <span className="font-mono text-sm font-semibold text-ink tabular">{vaNumber}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyVa}
                  className="btn-secondary h-8 px-2.5 text-xs"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-semantic-positive" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleConfirm}
                disabled={status === 'processing'}
                className="btn-primary w-full h-11 text-sm font-semibold"
              >
                {status === 'processing' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memproses...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" strokeWidth={1.75} />
                    <span>Bayar {formatRupiah(totalAmount)}</span>
                  </>
                )}
              </button>
              <p className="text-xs text-ink-muted text-center">
                Mode fallback lokal — pasang <code className="font-mono">MIDTRANS_SERVER_KEY</code> &amp; <code className="font-mono">VITE_MIDTRANS_CLIENT_KEY</code> di Vercel untuk popup Midtrans Snap resmi.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MidtransSnapModal;
