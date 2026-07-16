import Footer from '@/components/modified-components/Footer';
import Navbar from '@/components/modified-components/Navbar';
import RightReserved from '@/components/modified-components/RightReserved';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import { Check, Gift, Zap } from 'lucide-react';
import { route } from 'ziggy-js';

/**
 * Type Definitions
 */
interface User {
    id: number;
    name: string;
    email: string;
    profile_image?: string;
}

interface AuthProps {
    user: User | null;
}

interface Plan {
    id: number;
    name: string;
    slug: string;
    price: number;
    credits_awarded: number;
    bonus_credits: number; // ← NEW: bonus credits field
    features: string; // JSON string containing array of features
}

interface PageProps {
    auth: AuthProps;
    plans: Plan[];
    [key: string]: any;
}

// Assets
const Logo = '/storage/app/public/logo-removebg-preview.png';
const Profile_Image = '/storage/app/public/profile_image.png';

/**
 * Helper Functions
 */
const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(price);
};

/**
 * Parse features from JSON string stored in database.
 * Returns an array of feature strings.
 */
const parseFeatures = (featuresJson: string): string[] => {
    try {
        const parsed = JSON.parse(featuresJson);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('Failed to parse features:', error);
        return [];
    }
};

/**
 * CreditPackCard Component
 */
interface CreditPackCardProps {
    plan: Plan;
    isPopular: boolean;
    onBuy: (slug: string) => void;
    isLoggedIn: boolean;
}

function CreditPackCard({
    plan,
    isPopular,
    onBuy,
    isLoggedIn,
}: CreditPackCardProps) {
    const formattedPrice = formatPrice(plan.price);
    const features = parseFeatures(plan.features);
    const totalCredits = plan.credits_awarded + plan.bonus_credits;
    const bonusPercentage = Math.round(
        (plan.bonus_credits / plan.credits_awarded) * 100,
    );

    /**
     * Card visual state:
     *   1. Popular plan — primary-color highlight
     *   2. Default      — plain border with hover
     */
    const cardClasses = isPopular
        ? 'z-10 scale-[1.05] border-[var(--primary-color)] bg-[var(--secondary-color)]/30 shadow-2xl'
        : 'border-[var(--border)] bg-white hover:border-[var(--primary-color)] hover:shadow-lg';

    return (
        <div
            className={`group relative flex flex-col rounded-[var(--radius)] border p-8 transition-all duration-300 ${cardClasses}`}
        >
            {/* ── Popular Badge ── */}
            {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[var(--primary-color)] px-4 py-1.5 text-[11px] font-black tracking-[0.15em] whitespace-nowrap text-white uppercase shadow-lg">
                    Most Popular
                </div>
            )}

            {/* ── Pack header ── */}
            <div className="mb-8">
                <h3 className="mb-2 text-xl font-black tracking-tight text-[var(--foreground)]">
                    {plan.name}
                </h3>
                <p className="text-sm leading-relaxed font-medium text-[var(--gray-color)]">
                    Unlock premium content.
                </p>
            </div>

            {/* ── Pricing ── */}
            <div className="mb-8">
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black tracking-tighter text-[var(--foreground)]">
                        {formattedPrice}
                    </span>
                </div>

                {/* ── Credits Section with Bonus Badge ── */}
                <div className="mt-4 space-y-3">
                    {/* Main Credits Display */}
                    <div className="flex items-center gap-2 rounded-lg bg-[var(--primary-color)]/10 px-3 py-2 text-[11px] font-black tracking-wider text-[var(--primary-color)] uppercase">
                        <Zap className="h-4 w-4" strokeWidth={3} />
                        {plan.credits_awarded} Credits
                    </div>

                    {/* Bonus Credits Badge (High Visibility) */}
                    {plan.bonus_credits > 0 && (
                        <div className="flex items-center gap-2 rounded-lg bg-emerald-500/15 px-3 py-2 ring-1 ring-emerald-500/30">
                            <Gift
                                className="h-4 w-4 text-emerald-600"
                                strokeWidth={2.5}
                            />
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] font-black tracking-wider text-emerald-600 uppercase">
                                    Bonus
                                </span>
                                <span className="text-sm font-black text-emerald-600">
                                    +{plan.bonus_credits} Free (
                                    {bonusPercentage}%)
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Total Credits Highlight */}
                    {plan.bonus_credits > 0 && (
                        <div className="rounded-lg bg-gradient-to-r from-emerald-500/10 to-[var(--primary-color)]/10 px-3 py-2 text-center">
                            <p className="text-[10px] font-black tracking-wider text-[var(--gray-color)] uppercase">
                                Total Value
                            </p>
                            <p className="text-lg font-black text-[var(--foreground)]">
                                {totalCredits} Credits
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* ── Features list ── */}
            <div className="mb-10 flex-grow space-y-4">
                {features.length > 0 ? (
                    features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--primary-color)]/10">
                                <Check
                                    className="h-3 w-3 text-[var(--primary-color)]"
                                    strokeWidth={3}
                                />
                            </div>
                            <span className="text-sm font-semibold text-[var(--gray-color)]">
                                {feature}
                            </span>
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-[var(--gray-color)]/60">
                        No features listed
                    </p>
                )}
            </div>

            {/* ── CTA Button ── */}
            <button
                onClick={() => onBuy(plan.slug)}
                className={`w-full rounded-2xl py-4 text-sm font-black tracking-[0.1em] uppercase transition-all active:scale-[0.98] ${
                    isPopular
                        ? 'bg-[var(--primary-color)] text-white shadow-[var(--primary-color)]/20 shadow-xl hover:bg-[var(--hover-primary-color)]'
                        : 'bg-[var(--secondary-color)] text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white'
                }`}
            >
                {isLoggedIn ? 'Buy Pack' : 'Login to Buy'}
            </button>
        </div>
    );
}

/**
 * Main BuyCredits Page
 */
export default function BuyCredits() {
    const { auth, plans } = usePage<PageProps>().props;
    const isLoggedIn = !!auth?.user;

    const handleBuy = async (planSlug: string) => {
        if (!isLoggedIn) {
            window.location.href = route('login');
            return;
        }

        try {
            const response = await axios.post(`/checkout/${planSlug}`);
            window.location.href = response.data.url;
        } catch (error) {
            console.error('Checkout error:', error);
            // Optionally show error toast/notification
        }
    };

    // Determine popular pack by slug
    const isPopularPack = (plan: Plan) => plan.slug === 'pro-pack';

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--primary-color)]/20">
            <div className="mx-auto max-w-[1400px] px-6">
                <Navbar />

                <main className="py-16 md:py-24">
                    <div className="mx-auto mb-20 max-w-3xl text-center">
                        <h1 className="mb-6 text-5xl font-black tracking-tight md:text-7xl">
                            Buy{' '}
                            <span className="text-[var(--primary-color)]">
                                Credits.
                            </span>
                        </h1>
                        <p className="text-xl leading-relaxed font-medium text-[var(--gray-color)]">
                            Purchase a credit pack to unlock premium articles
                            instantly and support creators.
                        </p>
                    </div>

                    {/* ── Credit Packs Grid ── */}
                    {!plans || plans.length === 0 ? (
                        <div className="rounded-[3rem] border-2 border-dashed border-[var(--border)] bg-gray-50/50 py-24 text-center">
                            <p className="text-lg font-bold text-[var(--text-secondary-color)]">
                                No credit packs available at the moment.
                            </p>
                        </div>
                    ) : (
                        <div className="mx-auto grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 xl:grid-cols-4">
                            {plans.map((plan) => (
                                <CreditPackCard
                                    key={plan.id}
                                    plan={plan}
                                    isPopular={isPopularPack(plan)}
                                    onBuy={handleBuy}
                                    isLoggedIn={isLoggedIn}
                                />
                            ))}
                        </div>
                    )}

                    {/* ── Custom Pack CTA ── */}
                    <div className="mx-auto mt-32 max-w-4xl rounded-[2.5rem] border border-[var(--border)] bg-[var(--secondary-color)]/20 p-12 text-center">
                        <h3 className="mb-3 text-2xl font-black tracking-tight">
                            Need a custom pack?
                        </h3>
                        <p className="mb-8 text-base font-medium text-[var(--gray-color)]">
                            We offer tailored credit solutions for large
                            organizations and professional teams.
                        </p>
                        <button className="mx-auto flex items-center gap-2 text-sm font-black tracking-[0.2em] text-[var(--primary-color)] uppercase hover:underline">
                            Contact Sales <span className="text-xl">→</span>
                        </button>
                    </div>
                </main>

                <Footer />
            </div>
            <RightReserved />
        </div>
    );
}
