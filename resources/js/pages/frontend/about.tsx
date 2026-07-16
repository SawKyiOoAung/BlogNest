import Footer from '@/components/modified-components/Footer';
import Navbar from '@/components/modified-components/Navbar';
import RightReserved from '@/components/modified-components/RightReserved';
import { Link, router, usePage } from '@inertiajs/react';
import {
    BookOpen,
    ChevronDown,
    Facebook,
    Globe,
    Heart,
    Instagram,
    Mail,
    MapPin,
    Phone,
    Sparkles,
    Twitter,
} from 'lucide-react';
import { useState } from 'react';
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

interface PageProps {
    auth: AuthProps;
    [key: string]: any;
}

// Assets
const Logo = '/storage/app/public/logo-removebg-preview.png';
const Profile_Image = '/storage/app/public/profile_image.png';


/**
 * Main About Page Component
 */
export default function About() {
    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--primary-color)]/20">
            <div className="mx-auto max-w-6xl px-6">
                <Navbar />

                <main className="py-16 md:py-24">
                    {/* Hero Section */}
                    <div className="mx-auto mb-20 max-w-3xl text-center">
                        <h1 className="mb-6 text-4xl font-black tracking-tight md:text-6xl">
                            The Heart of{' '}
                            <span className="text-[var(--primary-color)]">
                                Human Experience.
                            </span>
                        </h1>
                        <p className="text-lg leading-relaxed font-medium text-[var(--gray-color)]">
                            Blog Nest is a space born from a simple love: the
                            love for reading about real people, sharing real
                            experiences, and discovering the facts that help us
                            navigate our daily lives.
                        </p>
                    </div>

                    {/* Mission Section */}
                    <div className="mb-24 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold tracking-tight">
                                Why Blog Nest?
                            </h2>
                            <p className="leading-relaxed text-[var(--gray-color)]">
                                I started this platform as a solo journey to
                                create a sanctuary for those who read daily.
                                Whether you're here to learn from others' life
                                facts or to practice your English pronunciation
                                and expose yourself to useful language, Blog
                                Nest is designed for you.
                            </p>
                            <p className="leading-relaxed text-[var(--gray-color)]">
                                It's more than just a blog; it's a tool for
                                self-regulation and growth through the power of
                                shared stories and practical knowledge.
                            </p>
                            <div className="pt-4">
                                <button className="rounded-xl bg-[var(--primary-color)] px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-[var(--hover-primary-color)]">
                                    Join the Journey
                                </button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col items-center space-y-3 rounded-3xl border border-[var(--border)] bg-[var(--secondary-color)]/30 p-6 text-center">
                                <BookOpen className="h-8 w-8 text-[var(--primary-color)]" />
                                <span className="text-sm font-bold">
                                    Daily Reading
                                </span>
                            </div>
                            <div className="flex flex-col items-center space-y-3 rounded-3xl border border-[var(--border)] bg-[var(--secondary-color)]/30 p-6 text-center">
                                <Heart className="h-8 w-8 text-[var(--primary-color)]" />
                                <span className="text-sm font-bold">
                                    Human Facts
                                </span>
                            </div>
                            <div className="flex flex-col items-center space-y-3 rounded-3xl border border-[var(--border)] bg-[var(--secondary-color)]/30 p-6 text-center">
                                <Globe className="h-8 w-8 text-[var(--primary-color)]" />
                                <span className="text-sm font-bold">
                                    Language Growth
                                </span>
                            </div>
                            <div className="flex flex-col items-center space-y-3 rounded-3xl border border-[var(--border)] bg-[var(--secondary-color)]/30 p-6 text-center">
                                <Sparkles className="h-8 w-8 text-[var(--primary-color)]" />
                                <span className="text-sm font-bold">
                                    Self Regulation
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Values Section */}
                    <div className="mb-24 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--secondary-color)]/20 p-10 md:p-16">
                        <div className="mb-12 text-center">
                            <h2 className="mb-4 text-3xl font-bold">
                                Our Core Values
                            </h2>
                            <p className="text-[var(--gray-color)]">
                                The principles that guide every story we share.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                            <div className="space-y-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-color)] font-bold text-white">
                                    1
                                </div>
                                <h4 className="text-lg font-bold">
                                    Authenticity
                                </h4>
                                <p className="text-sm leading-relaxed text-[var(--gray-color)]">
                                    We value real human experiences over
                                    artificial perfection. Every story matters.
                                </p>
                            </div>
                            <div className="space-y-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-color)] font-bold text-white">
                                    2
                                </div>
                                <h4 className="text-lg font-bold">
                                    Practicality
                                </h4>
                                <p className="text-sm leading-relaxed text-[var(--gray-color)]">
                                    We focus on facts and insights that help
                                    regulate and improve our daily lives.
                                </p>
                            </div>
                            <div className="space-y-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-color)] font-bold text-white">
                                    3
                                </div>
                                <h4 className="text-lg font-bold">Growth</h4>
                                <p className="text-sm leading-relaxed text-[var(--gray-color)]">
                                    Whether it's language or life, we are
                                    dedicated to continuous self-improvement.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Personal Note Section */}
                    <div className="mx-auto max-w-3xl space-y-8 text-center">
                        <div className="mb-4 inline-block rounded-full bg-[var(--secondary-color)] p-1">
                            <img
                                src={Profile_Image}
                                alt="Founder"
                                className="h-20 w-20 rounded-full border-2 border-white object-cover shadow-sm"
                            />
                        </div>
                        <h2 className="text-3xl font-bold">A Personal Note</h2>
                        <p className="text-lg leading-relaxed text-[var(--gray-color)] italic">
                            "I believe that by exposing ourselves to the useful
                            facts of others' lives, we find the tools to better
                            our own. Blog Nest is my way of sharing that belief
                            with the world."
                        </p>
                        <div className="pt-4">
                            <p className="font-bold text-[var(--primary-color)]">
                                Founder of Blog Nest
                            </p>
                            <p className="text-sm text-[var(--text-secondary-color)]">
                                Building solely, growing together.
                            </p>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
            <RightReserved/>
        </div>
    );
}
