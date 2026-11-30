import type { Metadata } from 'next';
import { Suspense } from 'react';
import CheckoutForm from './checkout-form';

export const metadata: Metadata = {
  title: 'Buy a licence — StockPilot',
  description: 'Pay securely with Paystack and receive your StockPilot licence key instantly.',
};

export default function CheckoutPage() {
  return (
    <main className="checkout">
      <div className="container">
        <div className="checkout-head">
          <h1>Buy your StockPilot licence</h1>
          <p>
            Pay securely with Paystack. The moment payment confirms, your licence key and the
            installer download appear on screen — install the app, then paste the key under Settings
            → Licence.
          </p>
        </div>
        <Suspense fallback={<div className="card">Loading checkout…</div>}>
          <CheckoutForm />
        </Suspense>
        <p className="fine-print" style={{ marginTop: 18 }}>
          Already paid but lost the key?{' '}
          <a href="/retrieve-key">Retrieve your licence key</a> with your order reference and
          checkout email.
        </p>
      </div>
    </main>
  );
}
