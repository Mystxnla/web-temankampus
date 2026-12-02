const MIDTRANS_SANDBOX_SNAP_URL = 'https://app.sandbox.midtrans.com/snap/snap.js';
const MIDTRANS_PROD_SNAP_URL = 'https://app.midtrans.com/snap/snap.js';

let snapScriptPromise = null;

/**
 * Menghasilkan Order ID unik berformat TemanKampus Midtrans.
 */
export function generateMidtransOrderId(planId = 'pro') {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  const tag = planId === 'pro_semester' ? 'SEM' : 'BLN';
  return `TK-${tag}-${y}${m}${d}-${rand}`;
}

/**
 * Menghasilkan nomor Virtual Account deterministik untuk mode simulator.
 */
export function generateVirtualAccountNumber(prefix = '39012', orderId = '') {
  const digits = orderId.replace(/\D/g, '').slice(-8).padEnd(8, '4');
  return `${prefix}${digits}`;
}

/**
 * Format rupiah standar Indonesia.
 */
export function formatRupiah(amount) {
  return `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;
}

/**
 * Memuat Midtrans Snap JS secara dinamis bila VITE_MIDTRANS_CLIENT_KEY tersedia.
 */
export function loadMidtransSnapScript() {
  const clientKey = import.meta.env.VITE_MIDTRANS_CLIENT_KEY;
  if (!clientKey) {
    return Promise.resolve(false);
  }

  if (typeof window !== 'undefined' && window.snap) {
    return Promise.resolve(true);
  }

  if (snapScriptPromise) {
    return snapScriptPromise;
  }

  const isProd = import.meta.env.VITE_MIDTRANS_IS_PRODUCTION === 'true';
  const scriptSrc = isProd ? MIDTRANS_PROD_SNAP_URL : MIDTRANS_SANDBOX_SNAP_URL;

  snapScriptPromise = new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${scriptSrc}"]`);
    if (existing) {
      resolve(Boolean(window.snap));
      return;
    }

    const script = document.createElement('script');
    script.src = scriptSrc;
    script.setAttribute('data-client-key', clientKey);
    script.async = true;
    script.onload = () => resolve(Boolean(window.snap));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  return snapScriptPromise;
}

/**
 * Meminta Snap token ke /api/midtrans/token (Vercel Serverless).
 * Jika env key belum diset atau sedang berjalan di vite dev tanpa backend,
 * otomatis fallback ke mode 'simulator'.
 */
export async function requestMidtransTransaction({
  orderId,
  planId,
  planName,
  amount,
  enabledPayments = [],
  customer = {},
}) {
  try {
    const res = await fetch('/api/midtrans/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId,
        planId,
        planName,
        amount,
        enabledPayments,
        customer,
      }),
    });

    if (!res.ok) {
      return { mode: 'simulator', orderId };
    }

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { mode: 'simulator', orderId };
    }

    const data = await res.json();
    if (data.mode === 'snap' && data.token) {
      return data;
    }

    return {
      mode: 'simulator',
      orderId: data.orderId || orderId,
      message: data.message || data.warning,
    };
  } catch {
    return { mode: 'simulator', orderId };
  }
}
