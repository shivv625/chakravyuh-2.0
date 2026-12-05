'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { SITE_CONFIG } from '@/content/site';
import {
  RegistrationPayload,
  ConfirmedRegistration,
} from '@/lib/registration';
import {
  ShieldCheck,
  CreditCard,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { RibbonButton } from '@/components/common/RibbonButton';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

interface PendingPayload {
  registration: RegistrationPayload;
  returnPath?: string;
}

export default function PaymentPage() {
  const router = useRouter();
  const [pending, setPending] = useState<PendingPayload | null>(null);
  const [orderInfo, setOrderInfo] = useState<{
    mode: 'live' | 'sandbox';
    orderId: string;
    amount: number;
    amountInr: number;
    currency: string;
    keyId: string | null;
  } | null>(null);
  const [isLoadingOrder, setIsLoadingOrder] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('chakravyuh_pending_registration');
      if (!raw) {
        setIsLoadingOrder(false);
        return;
      }
      const parsed: PendingPayload = JSON.parse(raw);
      setPending(parsed);

      fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamName: parsed.registration.teamName }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setOrderInfo(data);
          } else {
            setErrorMsg(data.error || 'Could not initialize payment session.');
          }
        })
        .catch(() => setErrorMsg('Network error creating payment order.'))
        .finally(() => setIsLoadingOrder(false));
    } catch {
      setIsLoadingOrder(false);
      setErrorMsg('Invalid pending registration session.');
    }
  }, []);

  const finalizeRegistration = async (paymentResult: {
    paymentMode: 'live' | 'sandbox';
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature?: string;
  }) => {
    if (!pending) return;
    setIsProcessing(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registration: pending.registration,
          ...paymentResult,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Failed to finalize squad registration.');
        setIsProcessing(false);
        return;
      }

      const confirmed: ConfirmedRegistration = {
        teamId: data.teamId,
        paymentId: data.paymentId,
        orderId: data.orderId,
        paymentStatus: 'CONFIRMED',
        paymentMode: data.paymentMode,
        amountInr: data.amountInr,
        emailSent: data.emailSent,
        emailStatusMessage: data.emailStatusMessage,
        registeredAt: data.registeredAt,
        registration: data.registration,
      };

      sessionStorage.setItem('chakravyuh_confirmed_team', JSON.stringify(confirmed));
      sessionStorage.setItem('chakravyuh_intro_shown', 'true');
      sessionStorage.removeItem('chakravyuh_pending_registration');

      const targetPath = pending.returnPath || '/portal';
      router.push(
        `${targetPath}?registration=success&teamId=${encodeURIComponent(data.teamId)}`
      );
    } catch {
      setErrorMsg('Network error finalizing registration.');
      setIsProcessing(false);
    }
  };

  const handlePayNow = async () => {
    if (!pending || !orderInfo) return;
    setErrorMsg('');

    if (orderInfo.mode === 'live' && orderInfo.keyId) {
      if (!window.Razorpay || !razorpayLoaded) {
        setErrorMsg('Razorpay SDK is still loading. Please try again in a moment.');
        return;
      }

      const rzp = new window.Razorpay({
        key: orderInfo.keyId,
        amount: orderInfo.amount,
        currency: orderInfo.currency,
        name: 'CHAKRAVYUH 2.0',
        description: `Team Registration — ${pending.registration.teamName}`,
        order_id: orderInfo.orderId,
        prefill: {
          name: pending.registration.leader.name,
          email: pending.registration.leader.email,
          contact: pending.registration.leader.phone,
        },
        theme: {
          color: '#3A1D0E',
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          await finalizeRegistration({
            paymentMode: 'live',
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
        },
      });
      rzp.open();
      return;
    }

    // Sandbox confirmation when Razorpay keys aren't yet configured
    await finalizeRegistration({
      paymentMode: 'sandbox',
      razorpay_order_id: orderInfo.orderId,
      razorpay_payment_id: `pay_sandbox_${Date.now()}`,
      razorpay_signature: 'sandbox_verified',
    });
  };

  const selectedPS = SITE_CONFIG.PROBLEM_STATEMENTS.find(
    (p) => p.id === pending?.registration.problemStatementId
  );

  return (
    <div className="min-h-screen bg-[#1A0B04] text-cream-parchment flex flex-col justify-between p-4 sm:p-6">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => setRazorpayLoaded(true)}
      />

      {/* Header */}
      <header className="max-w-3xl w-full mx-auto flex items-center justify-between border-b border-gold-rich/30 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gold-highlight bg-dark-chocolate">
            <Image
              src="/assets/chakravyuh_logo.png"
              alt="Chakravyuh 2.0"
              fill
              sizes="40px"
              className="object-contain p-1"
            />
          </div>
          <div>
            <h1 className="font-display text-base sm:text-lg text-gold-highlight font-black">
              CHAKRAVYUH 2.0 · RAZORPAY CHECKOUT
            </h1>
            <p className="text-xs text-cream-parchment/75">
              Secure Squad Registration Payment Gateway
            </p>
          </div>
        </div>

        <Link
          href={pending?.returnPath || '/portal'}
          className="inline-flex items-center gap-1.5 text-xs text-gold-highlight hover:underline font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portal</span>
        </Link>
      </header>

      {/* Main Checkout Card */}
      <main className="max-w-xl w-full mx-auto my-8">
        {isLoadingOrder ? (
          <div className="bg-cream-parchment text-navy-ink border-4 border-gold-rich rounded-2xl p-8 flex flex-col items-center gap-3 text-center">
            <Loader2 className="w-8 h-8 text-bronze-brown animate-spin" />
            <p className="font-headline font-bold">Initializing Razorpay Checkout...</p>
          </div>
        ) : !pending ? (
          <div className="bg-cream-parchment text-navy-ink border-4 border-gold-rich rounded-2xl p-8 flex flex-col items-center gap-4 text-center">
            <AlertCircle className="w-10 h-10 text-saffron" />
            <h2 className="font-headline text-xl font-bold text-dark-chocolate">
              No Pending Registration Found
            </h2>
            <p className="text-sm text-navy-ink/80">
              Please complete the squad registration form first before proceeding to payment.
            </p>
            <RibbonButton href="/portal" variant="primary" size="md">
              Return to Portal
            </RibbonButton>
          </div>
        ) : (
          <div className="bg-cream-parchment text-navy-ink border-4 border-gold-rich rounded-2xl shadow-2xl overflow-hidden">
            {/* Top Razorpay Banner */}
            <div className="bg-dark-chocolate text-cream-parchment px-6 py-4 flex items-center justify-between border-b-2 border-gold-rich">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-gold-highlight" />
                <div>
                  <span className="font-label text-[11px] uppercase tracking-widest text-gold-highlight font-bold block">
                    {orderInfo?.mode === 'live'
                      ? 'Razorpay Live Gateway'
                      : 'Razorpay Sandbox Checkout'}
                  </span>
                  <span className="font-headline text-base font-bold">
                    {pending.registration.teamName}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] uppercase text-cream-parchment/70 block">
                  Amount Payable
                </span>
                <span className="font-display text-2xl font-black text-gold-highlight">
                  ₹{orderInfo?.amountInr ?? 400}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex flex-col gap-5">
              <div className="bg-light-surface-container-lowest border border-gold-rich/60 rounded-xl p-4 text-sm flex flex-col gap-1.5">
                <p>
                  <strong className="text-bronze-brown">College:</strong>{' '}
                  {pending.registration.collegeName}
                </p>
                <p>
                  <strong className="text-bronze-brown">Problem Statement:</strong>{' '}
                  {selectedPS?.code} — {selectedPS?.spotlightHeading || selectedPS?.heading}
                </p>
                <p>
                  <strong className="text-bronze-brown">Team Leader:</strong>{' '}
                  {pending.registration.leader.name} ({pending.registration.leader.email})
                </p>
                <p>
                  <strong className="text-bronze-brown">Squad Size:</strong>{' '}
                  {pending.registration.teamSize} Warriors (Order: {orderInfo?.orderId})
                </p>
              </div>

              {orderInfo?.mode === 'sandbox' && (
                <div className="bg-amber-50 border border-gold-rich rounded-lg px-4 py-3 text-xs text-dark-chocolate">
                  <strong>Sandbox Test Mode:</strong> Live Razorpay API keys are not yet configured in <code>.env.local</code>. Confirming payment here generates your Unique Team ID, triggers SMTP confirmation email (if SMTP is configured), and redirects back to the landing page.
                </div>
              )}

              {errorMsg && (
                <div className="bg-red-50 border border-red-400 text-red-800 rounded-lg px-4 py-2.5 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handlePayNow}
                disabled={isProcessing}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-highlight via-gold-rich to-gold-highlight text-dark-chocolate font-headline text-sm sm:text-base uppercase font-black tracking-wider border-2 border-gold-rich shadow-lg hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 disabled:opacity-60"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Confirming Payment &amp; Generating Team ID...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    <span>
                      {orderInfo?.mode === 'live'
                        ? `Pay ₹${orderInfo.amountInr} with Razorpay`
                        : `Confirm Payment (₹${orderInfo?.amountInr ?? 400})`}
                    </span>
                    <CheckCircle2 className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-3xl w-full mx-auto text-center text-xs text-cream-parchment/60 pt-4 border-t border-gold-rich/20">
        Encrypted Payment &amp; Instant Team ID Consecration · Chakravyuh 2.0
      </footer>
    </div>
  );
}
