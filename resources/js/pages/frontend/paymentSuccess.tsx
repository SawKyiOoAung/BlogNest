import { Head, router } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Check, Loader2, Copy } from 'lucide-react';

// Define the structure of the incoming payment record from Laravel
interface PaymentRecord {
    id: number;
    amount: number;
    status: string;
    transaction_id: string;
    created_at: string;
}

interface CheckResponse {
    confirmed: boolean;
    payment: PaymentRecord | null;
}

export default function paymentSuccess() {
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [secondsElapsed, setSecondsElapsed] = useState(0);
    const [paymentDetails, setPaymentDetails] = useState<PaymentRecord | null>(
        null,
    );
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (isConfirmed) return;

        const interval: number = window.setInterval(() => {
            setSecondsElapsed((prev) => {
                const updatedTime = prev + 2;
                if (updatedTime >= 30) {
                    clearInterval(interval);
                }
                return updatedTime;
            });

            // Network call requesting both confirmation status and payment record data
            axios
                .get<CheckResponse>('/api/payment-check/')
                .then((response) => {
                    if (response.data.confirmed && response.data.payment) {
                        setIsConfirmed(true);
                        setPaymentDetails(response.data.payment);
                        clearInterval(interval);
                        router.reload({ only: ['auth'] });
                    }
                })
                .catch((error) => console.error('Checking error:', error));
        }, 2000);

        return () => clearInterval(interval);
    }, [isConfirmed]);

    const handleCopyTransactionId = () => {
        if (paymentDetails?.transaction_id) {
            navigator.clipboard.writeText(paymentDetails.transaction_id);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-12">
            <Head title="Processing Payment..." />

            <div className="w-full max-w-lg">
                {!isConfirmed ? (
                    /* ── LOADING STATE ── */
                    <div className="rounded-2xl bg-white p-12 shadow-sm ring-1 ring-slate-200">
                        <div className="flex flex-col items-center">
                            {/* Animated Spinner */}
                            <div className="mb-6 flex h-16 w-16 items-center justify-center">
                                <Loader2 className="h-8 w-8 animate-spin text-slate-400" strokeWidth={1.5} />
                            </div>

                            {/* Heading */}
                            <h2 className="mb-3 text-center text-2xl font-semibold text-slate-900">
                                Verifying Your Payment
                            </h2>

                            {/* Description */}
                            <p className="mb-8 text-center text-base text-slate-500 leading-relaxed">
                                We're securely processing your payment with your bank. This typically takes just a moment.
                            </p>

                            {/* Progress Indicator */}
                            <div className="flex items-center gap-2 text-sm text-slate-400">
                                <div className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                                <span>Checking status...</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* ── SUCCESS STATE ── */
                    <div className="rounded-2xl bg-white p-12 shadow-sm ring-1 ring-slate-200">
                        <div className="flex flex-col items-center">
                            {/* Success Icon */}
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                                <Check className="h-8 w-8 text-emerald-600" strokeWidth={2.5} />
                            </div>

                            {/* Heading */}
                            <h2 className="mb-2 text-center text-2xl font-semibold text-slate-900">
                                Payment Confirmed
                            </h2>

                            {/* Description */}
                            <p className="mb-10 text-center text-base text-slate-600 leading-relaxed">
                                Your payment has been processed successfully. Your credits have been added to your account.
                            </p>

                            {/* Order Summary Card */}
                            {paymentDetails && (
                                <div className="mb-10 w-full">
                                    {/* Card Header */}
                                    <div className="mb-6 pb-4 border-b border-slate-200">
                                        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                                            Order Summary
                                        </h3>
                                    </div>

                                    {/* Summary Items */}
                                    <div className="space-y-5">
                                        {/* Amount Paid */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600">
                                                Amount Paid
                                            </span>
                                            <span className="text-lg font-semibold text-slate-900">
                                                ${Number(paymentDetails.amount).toFixed(2)}
                                            </span>
                                        </div>

                                        {/* Divider */}
                                        <div className="h-px bg-slate-100" />

                                        {/* Status */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600">
                                                Status
                                            </span>
                                            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1">
                                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                                <span className="text-sm font-medium capitalize text-emerald-700">
                                                    {paymentDetails.status}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        <div className="h-px bg-slate-100" />

                                        {/* Transaction ID */}
                                        <div className="flex items-start justify-between gap-4">
                                            <span className="text-sm text-slate-600">
                                                Transaction ID
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <code className="rounded bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 break-all text-right max-w-xs">
                                                    {paymentDetails.transaction_id}
                                                </code>
                                                <button
                                                    onClick={handleCopyTransactionId}
                                                    className="flex-shrink-0 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                                                    title="Copy transaction ID"
                                                >
                                                    <Copy className="h-4 w-4" strokeWidth={2} />
                                                </button>
                                            </div>
                                        </div>

                                        {copied && (
                                            <div className="text-center text-xs text-emerald-600 font-medium">
                                                Copied to clipboard
                                            </div>
                                        )}

                                        {/* Divider */}
                                        <div className="h-px bg-slate-100" />

                                        {/* Date */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600">
                                                Date & Time
                                            </span>
                                            <span className="text-sm font-medium text-slate-900">
                                                {formatDate(paymentDetails.created_at)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Primary CTA Button */}
                            <button
                                onClick={() => router.visit('/dashboard')}
                                className="w-full rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-slate-800 active:scale-[0.98] shadow-sm"
                            >
                                Go to Dashboard
                            </button>

                            {/* Secondary Info */}
                            <p className="mt-6 text-center text-xs text-slate-500">
                                A confirmation email has been sent to your inbox.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
