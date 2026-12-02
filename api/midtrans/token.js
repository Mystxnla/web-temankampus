/**
 * Vercel Serverless Function — Midtrans Snap Sandbox Token Generator
 * POST /api/midtrans/token
 *
 * Jika MIDTRANS_SERVER_KEY belum diisi di environment Vercel / .env.local,
 * endpoint mengembalikan { mode: 'simulator' } agar frontend otomatis
 * menjalankan Midtrans Snap Interactive Checkout Simulator.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  const isProduction = process.env.MIDTRANS_IS_PRODUCTION === 'true';

  const {
    orderId,
    planId = 'pro_monthly',
    planName = 'TemanKampus Pro Bulanan',
    amount = 15000,
    enabledPayments = [],
    customer = {},
  } = req.body || {};

  const safeOrderId =
    orderId || `TK-PRO-${Date.now().toString().slice(-8)}`;
  const grossAmount = Math.max(1000, Math.round(Number(amount) || 15000));

  if (!serverKey) {
    return res.status(200).json({
      mode: 'simulator',
      orderId: safeOrderId,
      message:
        'MIDTRANS_SERVER_KEY belum dikonfigurasi — menggunakan Midtrans Snap Simulator.',
    });
  }

  const snapUrl = isProduction
    ? 'https://app.midtrans.com/snap/v1/transactions'
    : 'https://app.sandbox.midtrans.com/snap/v1/transactions';

  const authHeader = Buffer.from(`${serverKey}:`).toString('base64');

  const payload = {
    transaction_details: {
      order_id: safeOrderId,
      gross_amount: grossAmount,
    },
    item_details: [
      {
        id: planId,
        price: grossAmount,
        quantity: 1,
        name: String(planName).slice(0, 50),
      },
    ],
    customer_details: {
      first_name: customer.name || 'Mahasiswa TemanKampus',
      email: customer.email || 'mahasiswa@temankampus.id',
    },
    ...(Array.isArray(enabledPayments) && enabledPayments.length > 0
      ? { enabled_payments: enabledPayments }
      : {}),
  };

  try {
    const response = await fetch(snapUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Basic ${authHeader}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok || !data.token) {
      return res.status(200).json({
        mode: 'simulator',
        orderId: safeOrderId,
        warning: data.error_messages?.[0] || 'Fallback ke Midtrans Snap Simulator',
      });
    }

    return res.status(200).json({
      mode: 'snap',
      token: data.token,
      redirectUrl: data.redirect_url,
      orderId: safeOrderId,
      environment: isProduction ? 'production' : 'sandbox',
    });
  } catch {
    return res.status(200).json({
      mode: 'simulator',
      orderId: safeOrderId,
      warning: 'Gagal menghubungi Midtrans API — menggunakan mode simulator.',
    });
  }
}
