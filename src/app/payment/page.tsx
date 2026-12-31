'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { SITE_CONFIG } from '@/content/site';
import {
  formatInr,
  getRegistrationFeeBreakdown,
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

interface RazorpayInstance {
  open: () => void;
  on: (event: string, callback: (resp: { error?: { description?: string; reason?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

interface PendingPayload {
  registration: RegistrationPayload;
  returnPath?: string;
}

export default function PaymentPage() {
  const router = useRouter();
  const [pending, setPending] = useState<PendingPayload | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const hasAutoOpenedRef = useRef(false);
  const isOpeningRef = useRef(false);

  const { baseFeeInr, gstInr, upfrontFeeInr, totalInr, totalPaise } = getRegistrationFeeBreakdown();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      setRazorpayLoaded(true);
    }
    try {
      const raw = sessionStorage.getItem('chakravyuh_pending_registration');
      if (raw) {
        setPending(JSON.parse(raw));
      }
    } catch {
      setErrorMsg('Invalid pending registration session.');
    } finally {
      setIsInitializing(false);
    }
  }, []);

  const verifyAndFinalizeRegistration = useCallback(
    async (paymentResult: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    }) => {
      if (!pending) return;
      setIsProcessing(true);
      setErrorMsg('');

      try {
        // Step 3: Verify HMAC-SHA256 payment signature on backend first
        const verifyRes = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...paymentResult,
            leaderEmail: pending.registration.leader.email,
          }),
        });
        const verifyData = await verifyRes.json();

        if (!verifyRes.ok || !verifyData.verified) {
          setErrorMsg(
            verifyData.error || 'Payment signature verification failed. Payment not confirmed.'
          );
          setIsProcessing(false);
          return;
        }

        // Finalize squad registration, issue unique Team ID, and dispatch SMTP mail
        const regRes = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            registration: pending.registration,
            paymentMode: 'live',
            ...paymentResult,
          }),
        });
        const regData = await regRes.json();

        if (!regRes.ok || !regData.success) {
          setErrorMsg(regData.error || 'Failed to finalize squad registration.');
          setIsProcessing(false);
          return;
        }

        const confirmed: ConfirmedRegistration = {
          teamId: regData.teamId,
          paymentId: regData.paymentId,
          orderId: regData.orderId,
          paymentStatus: 'CONFIRMED',
          paymentMode: regData.paymentMode,
          amountInr: regData.amountInr,
          emailSent: regData.emailSent,
          emailStatusMessage: regData.emailStatusMessage,
          registeredAt: regData.registeredAt,
          registration: regData.registration,
        };

        sessionStorage.setItem('chakravyuh_confirmed_team', JSON.stringify(confirmed));
        sessionStorage.setItem('chakravyuh_intro_shown', 'true');
        sessionStorage.removeItem('chakravyuh_pending_registration');

        const targetPath =
          pending.returnPath && pending.returnPath !== '/maintainance' ? pending.returnPath : '/';
        router.push(
          `${targetPath}?registration=success&teamId=${encodeURIComponent(regData.teamId)}`
        );
      } catch {
        setErrorMsg('Network error verifying payment. Please contact support with your Payment ID.');
        setIsProcessing(false);
      }
    },
    [pending, router]
  );

  const ensureRazorpayScript = useCallback(async (): Promise<boolean> => {
    if (typeof window === 'undefined') return false;
    if (window.Razorpay) {
      setRazorpayLoaded(true);
      return true;
    }

    return new Promise((resolve) => {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      );
      if (existing) {
        if (window.Razorpay) {
          setRazorpayLoaded(true);
          resolve(true);
          return;
        }
        const onLoad = () => {
          setRazorpayLoaded(Boolean(window.Razorpay));
          resolve(Boolean(window.Razorpay));
        };
        const onErr = () => resolve(false);
        existing.addEventListener('load', onLoad, { once: true });
        existing.addEventListener('error', onErr, { once: true });
        setTimeout(() => resolve(Boolean(window.Razorpay)), 4000);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => {
        setRazorpayLoaded(Boolean(window.Razorpay));
        resolve(Boolean(window.Razorpay));
      };
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }, []);

  const handlePayNow = useCallback(async () => {
    if (!pending || isOpeningRef.current) return;
    isOpeningRef.current = true;
    setErrorMsg('');
    setIsProcessing(true);

    try {
      const sdkReady = await ensureRazorpayScript();
      if (!sdkReady || !window.Razorpay) {
        setErrorMsg('Razorpay SDK failed to load. Please disable ad-blockers and try again.');
        setIsProcessing(false);
        isOpeningRef.current = false;
        return;
      }

      // Step 1: Create Razorpay order from backend
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          receipt: `rcpt_ckv2_${Date.now()}`,
          teamName: pending.registration.teamName,
          leaderEmail: pending.registration.leader.email,
        }),
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.order_id) {
        setErrorMsg(orderData.error || 'Unable to create Razorpay order.');
        setIsProcessing(false);
        isOpeningRef.current = false;
        return;
      }

      // Always prefer the exact key returned by the order-creation endpoint so key and order_id never mismatch
      const checkoutKey = orderData.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!checkoutKey) {
        setErrorMsg('Razorpay public key is not configured.');
        setIsProcessing(false);
        isOpeningRef.current = false;
        return;
      }

      const rawPhone = pending.registration.leader.phone.replace(/\D/g, '');
      const normalizedContact =
        rawPhone.length === 10 ? `+91${rawPhone}` : pending.registration.leader.phone;

      // Step 2: Open Razorpay Standard Checkout modal
      const checkoutDescription = `Team Registration (₹${formatInr(baseFeeInr)} + ₹${formatInr(gstInr)} GST + ₹${formatInr(upfrontFeeInr)} Upfront) — ${pending.registration.teamName}`;

      const rzp = new window.Razorpay({
        key: checkoutKey,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'CHAKRAVYUH 2.0',
        description: checkoutDescription,
        order_id: orderData.order_id,
        prefill: {
          name: pending.registration.leader.name,
          email: pending.registration.leader.email,
          contact: normalizedContact,
        },
        notes: {
          teamName: pending.registration.teamName,
          collegeName: pending.registration.collegeName,
          registrationFee: `₹${formatInr(baseFeeInr)}`,
          gst: `₹${formatInr(gstInr)}`,
          upfrontFees: `₹${formatInr(upfrontFeeInr)}`,
          totalPayable: `₹${formatInr(totalInr)}`,
        },
        theme: {
          color: '#3A1D0E',
        },
        modal: {
          ondismiss: () => {
            isOpeningRef.current = false;
            setIsProcessing(false);
            setErrorMsg('Payment cancelled. Click Pay to retry whenever ready.');
          },
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          isOpeningRef.current = false;
          await verifyAndFinalizeRegistration(response);
        },
      });

      rzp.on('payment.failed', (response) => {
        isOpeningRef.current = false;
        setIsProcessing(false);
        const reason =
          response?.error?.description ||
          response?.error?.reason ||
          'Payment failed in Razorpay checkout.';
        setErrorMsg(`Payment failed: ${reason}`);
      });

      rzp.open();
    } catch {
      isOpeningRef.current = false;
      setErrorMsg('Network error initiating Razorpay checkout.');
      setIsProcessing(false);
    }
  }, [baseFeeInr, ensureRazorpayScript, gstInr, pending, totalInr, upfrontFeeInr, verifyAndFinalizeRegistration]);

  // Auto-open Razorpay Checkout cleanly as soon as the user arrives on /payment
  useEffect(() => {
    if (!isInitializing && pending && razorpayLoaded && !hasAutoOpenedRef.current) {
      hasAutoOpenedRef.current = true;
      handlePayNow();
    }
  }, [isInitializing, pending, razorpayLoaded, handlePayNow]);

  const selectedPS = SITE_CONFIG.PROBLEM_STATEMENTS.find(
    (p) => p.id === pending?.registration.problemStatementId
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#1A0B04] text-cream-parchment flex flex-col justify-between p-3 pb-16 sm:p-6">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => setRazorpayLoaded(true)}
        onReady={() => setRazorpayLoaded(true)}
        onError={() =>
          setErrorMsg('Failed to load Razorpay Checkout script. Please disable any ad-blocker and refresh.')
        }
      />

      {/* Header */}
      <header className="max-w-3xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-b border-gold-rich/30 pb-4">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="relative w-10 h-10 shrink-0 rounded-full overflow-hidden border border-gold-highlight bg-dark-chocolate">
            <Image
              src="/assets/chakravyuh_logo.png"
              alt="Chakravyuh 2.0"
              fill
              sizes="40px"
              className="object-contain p-1"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-sm sm:text-lg text-gold-highlight font-black leading-tight">
              CHAKRAVYUH 2.0 · RAZORPAY CHECKOUT
            </h1>
            <p className="text-xs text-cream-parchment/75">
              Razorpay Standard Web Checkout
            </p>
          </div>
        </div>

        <Link
          href={pending?.returnPath || '/'}
          className="inline-flex items-center gap-1.5 text-xs text-gold-highlight hover:underline font-bold shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Website</span>
        </Link>
      </header>

      {/* Main Checkout Card */}
      <main className="max-w-xl w-full mx-auto my-5 sm:my-8">
        {isInitializing ? (
          <div className="bg-cream-parchment text-navy-ink border-4 border-gold-rich rounded-2xl p-8 flex flex-col items-center gap-3 text-center">
            <Loader2 className="w-8 h-8 text-bronze-brown animate-spin" />
            <p className="font-headline font-bold">Loading Registration Session...</p>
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
            <RibbonButton href="/" variant="primary" size="md">
              Return to Website
            </RibbonButton>
          </div>
        ) : (
          <div className="bg-cream-parchment text-navy-ink border-4 border-gold-rich rounded-2xl shadow-2xl overflow-hidden">
            {/* Top Razorpay Banner */}
            <div className="bg-dark-chocolate text-cream-parchment px-4 py-3.5 sm:px-6 sm:py-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-gold-rich">
              <div className="flex items-center gap-2.5 min-w-0">
                <ShieldCheck className="w-6 h-6 text-gold-highlight shrink-0" />
                <div className="min-w-0">
                  <span className="font-label text-[11px] uppercase tracking-widest text-gold-highlight font-bold block">
                    Razorpay Verified Checkout
                  </span>
                  <span className="font-headline text-sm sm:text-base font-bold break-words">
                    {pending.registration.teamName}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[11px] uppercase text-gold-highlight font-bold block">
                  New Year 50% Off · Amount Payable
                </span>
                <div className="flex items-baseline justify-end gap-2">
                  <span className="font-display text-sm text-cream-parchment/60 line-through">
                    ₹499
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-black text-gold-highlight">
                    ₹{formatInr(totalInr)}
                  </span>
                </div>
                {(gstInr > 0 || upfrontFeeInr > 0) && (
                  <span className="text-[11px] text-cream-parchment/80 block">
                    ₹{formatInr(baseFeeInr)} + ₹{formatInr(gstInr)} GST + ₹{formatInr(upfrontFeeInr)} Upfront
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">
              <div className="bg-light-surface-container-lowest border border-gold-rich/60 rounded-xl p-3.5 sm:p-4 text-xs sm:text-sm flex flex-col gap-1.5 min-w-0 break-words">
                <p>
                  <strong className="text-bronze-brown">College:</strong>{' '}
                  {pending.registration.collegeName}
                </p>
                <p>
                  <strong className="text-bronze-brown">Problem Statement:</strong>{' '}
                  {selectedPS?.code} — {selectedPS?.spotlightHeading || selectedPS?.heading}
                </p>
                <p className="break-all">
                  <strong className="text-bronze-brown">Team Leader:</strong>{' '}
                  {pending.registration.leader.name} ({pending.registration.leader.email})
                </p>
                <p>
                  <strong className="text-bronze-brown">Squad Size:</strong>{' '}
                  {pending.registration.teamSize} Warriors
                </p>
                <div className="border-t border-gold-rich/30 mt-1.5 pt-2 flex flex-col gap-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-navy-ink/80">Registration Fee (50% Off):</span>
                    <span className="font-bold">
                      <span className="line-through text-navy-ink/50 mr-1.5">₹499</span>
                      ₹{formatInr(baseFeeInr)}
                    </span>
                  </div>
                  {gstInr > 0 && (
                    <div className="flex justify-between">
                      <span className="text-navy-ink/80">GST (50% Off):</span>
                      <span className="font-bold">₹{formatInr(gstInr)}</span>
                    </div>
                  )}
                  {upfrontFeeInr > 0 && (
                    <div className="flex justify-between">
                      <span className="text-navy-ink/80">Upfront Fees (50% Off):</span>
                      <span className="font-bold">₹{formatInr(upfrontFeeInr)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-dark-chocolate font-black pt-1 border-t border-gold-rich/20">
                    <span>Total on Razorpay:</span>
                    <span>₹{formatInr(totalInr)}</span>
                  </div>
                </div>
              </div>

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
                className="w-full py-3.5 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-gold-highlight via-gold-rich to-gold-highlight text-dark-chocolate font-headline text-sm sm:text-base uppercase font-black tracking-wider border-2 border-gold-rich shadow-lg hover:brightness-105 active:scale-[0.99] transition-all flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 disabled:opacity-60"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Opening Razorpay (₹{formatInr(totalInr)})...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    <span className="line-through opacity-55 text-xs font-normal">₹499</span>
                    <span className="border border-dark-chocolate/40 bg-dark-chocolate text-gold-highlight px-2 py-0.5 text-[10px] font-black tracking-[0.16em]">
                      50% OFF
                    </span>
                    <span className="font-display font-black">₹250</span>
                    <span className="text-xs font-bold opacity-85">
                      · Pay ₹{formatInr(totalInr)}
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
        Powered by Razorpay Standard Checkout · Chakravyuh 2.0
      </footer>
    </div>
  );
}
