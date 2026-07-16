import { Link } from '@inertiajs/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { route } from 'ziggy-js';
import { Button } from '../ui/button';

export default function ButtonSection() {
    return (
        <section className="relative mt-20 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--secondary-color)]/30 px-8 py-16 text-center sm:px-20">
            {/* Subtle Decorative Background Element */}
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[var(--primary-color)]/5 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[var(--primary-color)]/5 blur-3xl" />

            <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
                {/* Small Badge */}
                <div className="mb-6 flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-1.5 text-[10px] font-bold tracking-widest text-[var(--primary-color)] uppercase shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    <span>Your Story Starts Here</span>
                </div>

                {/* Main Heading */}
                <h2 className="mb-4 text-3xl font-black tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl">
                    What do you want to{' '}
                    <span className="text-[var(--primary-color)]">write</span>{' '}
                    today?
                </h2>

                {/* Subtext */}
                <p className="mb-10 max-w-xl text-base leading-relaxed font-medium text-[var(--gray-color)]">
                    A blank page is waiting. Your ideas don’t need
                    permission—they just need a place to grow.
                </p>

                {/* Action Button */}
                <Link href={route('blogs.create')}>
                    <Button className="group h-14 rounded-2xl bg-[var(--primary-color)] px-8 text-base font-bold text-white shadow-lg transition-all hover:bg-[var(--hover-primary-color)] hover:shadow-xl active:scale-95">
                        <span className="flex items-center gap-2">
                            Open Editor
                            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                    </Button>
                </Link>

                {/* Optional Hint */}
                <p className="mt-6 text-[10px] font-bold tracking-widest text-[var(--text-secondary-color)] uppercase">
                    Join our community of writers
                </p>
            </div>
        </section>
    );
}
