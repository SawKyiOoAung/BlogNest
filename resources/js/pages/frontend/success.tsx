import Footer from '@/components/modified-components/Footer';
import Navbar from '@/components/modified-components/Navbar';
import RightReserved from '@/components/modified-components/RightReserved';
import { usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Crown,
    Infinity,
    Shield,
    Sparkles,
    Zap,
} from 'lucide-react';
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
    duration_in_days: number | null;
}

interface Subscription {
    plan_id: number;
    status: 'active' | 'expired' | 'cancelled';
    starts_at: string;
    ends_at: string | null;
}

interface PageProps {
    auth: AuthProps;
    subscription: Subscription;
    plan: Plan;
    [key: string]: any;
}

/**
 * Helper Functions
 */
const formatDuration = (days: number | null): string => {
    if (days === null) return 'Lifetime Access';
    if (days === 365) return '1 Year';
    if (days === 180) return '6 Months';
    if (days === 30) return '1 Month';
    return `${Math.round(days / 30)} Months`;
};

const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(price);
};

/**
 * Premium Status Card — shows the activated subscription details
 */
interface PremiumStatusCardProps {
    plan: Plan;
    subscription: Subscription;
}

function PremiumStatusCard({ plan, subscription }: PremiumStatusCardProps) {
    const isLifetime = subscription.ends_at === null;
    const duration = formatDuration(plan.duration_in_days);
    const price = formatPrice(plan.price);

    const expiryText = isLifetime
        ? 'Lifetime Access'
        : `Active until ${formatDate(subscription.ends_at!)}`;

    return (
        <div className="mx-auto max-w-2xl">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--primary-color)]/15 bg-gradient-to-br from-[var(--primary-color)]/8 via-[var(--secondary-color)]/20 to-[var(--primary-color)]/5 p-8 shadow-[var(--primary-color)]/5 shadow-xl md:p-10">
                {/* Decorative glow elements */}
                <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[var(--primary-color)]/8 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[var(--primary-color)]/5 blur-3xl" />

                <div className="relative space-y-8">
                    {/* Header with success icon */}
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30">
                                <CheckCircle2
                                    className="h-6 w-6 text-emerald-500"
                                    strokeWidth={2.5}
                                />
                            </div>
                            <div>
                                <p className="text-[11px] font-black tracking-[0.15em] text-[var(--primary-color)] uppercase">
                                    Payment Confirmed
                                </p>
                                <h3 className="text-lg font-black tracking-tight text-[var(--foreground)]">
                                    Welcome to Premium
                                </h3>
                            </div>
                        </div>

                        {/* Premium badge */}
                        <div className="flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 ring-1 ring-amber-500/20">
                            <Crown
                                className="h-3.5 w-3.5 text-amber-500"
                                strokeWidth={2.5}
                            />
                            <span className="text-[10px] font-black tracking-wider text-amber-600 uppercase">
                                Premium
                            </span>
                        </div>
                    </div>

                    {/* Plan details grid */}
                    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                        {/* Plan Name */}
                        <div>
                            <p className="text-[10px] font-black tracking-[0.12em] text-[var(--gray-color)]/60 uppercase">
                                Plan
                            </p>
                            <p className="mt-2 text-lg font-black text-[var(--foreground)]">
                                {plan.name}
                            </p>
                        </div>

                        {/* Duration */}
                        <div>
                            <p className="text-[10px] font-black tracking-[0.12em] text-[var(--gray-color)]/60 uppercase">
                                Duration
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                                {isLifetime ? (
                                    <Infinity
                                        className="h-5 w-5 text-[var(--primary-color)]"
                                        strokeWidth={2}
                                    />
                                ) : (
                                    <Zap
                                        className="h-5 w-5 text-[var(--primary-color)]"
                                        strokeWidth={2}
                                    />
                                )}
                                <p className="font-black text-[var(--foreground)]">
                                    {duration}
                                </p>
                            </div>
                        </div>

                        {/* Price */}
                        <div>
                            <p className="text-[10px] font-black tracking-[0.12em] text-[var(--gray-color)]/60 uppercase">
                                Amount
                            </p>
                            <p className="mt-2 text-lg font-black text-[var(--foreground)]">
                                {price}
                            </p>
                        </div>

                        {/* Status */}
                        <div>
                            <p className="text-[10px] font-black tracking-[0.12em] text-[var(--gray-color)]/60 uppercase">
                                Status
                            </p>
                            <p className="mt-2 text-sm font-bold text-emerald-600">
                                {expiryText}
                            </p>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-[var(--primary-color)]/0 via-[var(--primary-color)]/10 to-[var(--primary-color)]/0" />

                    {/* Transaction info */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black tracking-[0.12em] text-[var(--gray-color)]/60 uppercase">
                                Subscription Active
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                                {formatDate(subscription.starts_at)}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black tracking-[0.12em] text-[var(--gray-color)]/60 uppercase">
                                Confirmation
                            </p>
                            <p className="mt-1 font-mono text-xs font-bold text-[var(--primary-color)]">
                                #{subscription.plan_id}-
                                {new Date().getTime().toString().slice(-6)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Premium Benefits Card — displays a single premium feature
 */
interface BenefitCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

function BenefitCard({ icon, title, description }: BenefitCardProps) {
    return (
        <div className="group rounded-2xl border border-[var(--border)]/50 bg-white/40 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[var(--primary-color)]/30 hover:bg-white/60 hover:shadow-[var(--primary-color)]/5 hover:shadow-lg">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-color)]/10 transition-colors group-hover:bg-[var(--primary-color)]/15">
                <div className="text-[var(--primary-color)]">{icon}</div>
            </div>
            <h4 className="mb-2 font-black tracking-tight text-[var(--foreground)]">
                {title}
            </h4>
            <p className="text-sm leading-relaxed font-medium text-[var(--gray-color)]">
                {description}
            </p>
        </div>
    );
}

/**
 * Main Success Page
 */
export default function Success() {
    const { auth, subscription, plan } = usePage<PageProps>().props;
    const user = auth?.user;

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--primary-color)]/20">
            <div className="mx-auto max-w-[1400px] px-6">
                <Navbar />

                <main className="py-16 md:py-24">
                    {/* ── Hero Section ── */}
                    <div className="mx-auto mb-16 max-w-3xl text-center md:mb-24">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 ring-1 ring-emerald-500/20">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            <span className="text-[11px] font-black tracking-wider text-emerald-600 uppercase">
                                Success
                            </span>
                        </div>

                        <h1 className="mb-6 text-5xl font-black tracking-tight md:text-7xl">
                            Membership{' '}
                            <span className="text-[var(--primary-color)]">
                                Activated.
                            </span>
                        </h1>

                        <p className="text-lg leading-relaxed font-medium text-[var(--gray-color)] md:text-xl">
                            Your premium membership is now active. Enjoy
                            unlimited blogging, advanced tools, and exclusive
                            features.
                        </p>
                    </div>

                    {/* ── Premium Status Card ── */}
                    <div className="mb-20 md:mb-28">
                        <PremiumStatusCard
                            plan={plan}
                            subscription={subscription}
                        />
                    </div>

                    {/* ── Premium Benefits Section ── */}
                    <div className="mx-auto mb-20 max-w-4xl md:mb-28">
                        <div className="mb-12 text-center">
                            <h2 className="mb-4 text-3xl font-black tracking-tight md:text-4xl">
                                Your Premium Benefits
                            </h2>
                            <p className="text-base font-medium text-[var(--gray-color)]">
                                Unlock the full potential of your blogging
                                platform
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <BenefitCard
                                icon={
                                    <BookOpen
                                        className="h-5 w-5"
                                        strokeWidth={2}
                                    />
                                }
                                title="Unlimited Publishing"
                                description="Create and publish unlimited blog posts without any restrictions or limitations."
                            />
                            <BenefitCard
                                icon={
                                    <Sparkles
                                        className="h-5 w-5"
                                        strokeWidth={2}
                                    />
                                }
                                title="Advanced Editor"
                                description="Access our powerful editor with rich formatting, media tools, and scheduling options."
                            />
                            <BenefitCard
                                icon={
                                    <Shield
                                        className="h-5 w-5"
                                        strokeWidth={2}
                                    />
                                }
                                title="Premium Identity"
                                description="Customize your profile with premium themes, verified badge, and exclusive branding."
                            />
                            <BenefitCard
                                icon={
                                    <Zap className="h-5 w-5" strokeWidth={2} />
                                }
                                title="Priority Support"
                                description="Get fast-tracked support with dedicated help from our premium support team."
                            />
                        </div>
                    </div>

                    {/* ── Action Buttons ── */}
                    <div className="mx-auto max-w-2xl">
                        <div className="rounded-2xl border border-[var(--border)]/50 bg-white/30 p-8 backdrop-blur-sm md:p-10">
                            <h3 className="mb-2 text-center text-lg font-black tracking-tight">
                                What's Next?
                            </h3>
                            <p className="mb-8 text-center text-sm font-medium text-[var(--gray-color)]">
                                Choose where you'd like to go
                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">
                                {/* Go to Dashboard Button */}
                                <a
                                    href={route('dashboard')}
                                    className="group flex flex-1 items-center justify-center gap-3 rounded-2xl bg-[var(--primary-color)] px-6 py-4 text-sm font-black tracking-[0.1em] text-white uppercase shadow-[var(--primary-color)]/20 shadow-lg transition-all hover:shadow-[var(--primary-color)]/30 hover:shadow-xl active:scale-[0.98]"
                                >
                                    Go to Dashboard
                                    <ArrowRight
                                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                        strokeWidth={3}
                                    />
                                </a>

                                {/* Go to Home Button */}
                                <a
                                    href={route('home')}
                                    className="flex flex-1 items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-white px-6 py-4 text-sm font-black tracking-[0.1em] text-[var(--primary-color)] uppercase transition-all hover:border-[var(--primary-color)] hover:bg-[var(--primary-color)]/5 active:scale-[0.98]"
                                >
                                    Go to Home
                                    <ArrowRight
                                        className="h-4 w-4"
                                        strokeWidth={3}
                                    />
                                </a>
                            </div>

                            {/* Optional: Email confirmation note */}
                            <div className="mt-8 rounded-lg bg-[var(--secondary-color)]/30 p-4">
                                <p className="text-center text-xs font-medium text-[var(--gray-color)]">
                                    A confirmation email has been sent to{' '}
                                    <span className="font-bold text-[var(--foreground)]">
                                        {user?.email}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
            <RightReserved />
        </div>
    );
}
