import { Link } from '@inertiajs/react';
import DOMPurify from 'dompurify';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';

interface Props {
    id: number,
    image: string;
    date: string;
    author: string;
    excerpt: string;
    category: string;
    title: string;
}

export default function FeaturedPost({
    id,
    category,
    image,
    title,
    date,
    author,
    excerpt,
}: Props) {
    const [isHovered, setIsHovered] = useState(false);

    const formatDate = (dateString: string) => {
        try {
            return new Intl.DateTimeFormat('en-us', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
            }).format(new Date(dateString));
        } catch (e) {
            return dateString;
        }
    };

    const sanitizedExcerpt = DOMPurify.sanitize(excerpt);

    return (
        <div
            className="group relative mb-12 overflow-hidden rounded-[var(--radius)] bg-white transition-all duration-500"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Category Badges */}
            <div className="absolute top-6 left-6 z-20 flex gap-2">
                <span className="rounded-full bg-[var(--primary-color)] px-4 py-1.5 text-[10px] font-bold tracking-widest text-white uppercase shadow-lg">
                    {category}
                </span>
                <span className="rounded-full bg-black/80 px-4 py-1.5 text-[10px] font-bold tracking-widest text-white uppercase shadow-lg backdrop-blur-md">
                    Latest
                </span>
            </div>

            {/* Image Container */}
            <div className="relative h-[400px] w-full overflow-hidden rounded-[var(--radius)] shadow-xl md:h-[500px]">
                <img
                    src={image}
                    alt={title}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out`}
                />
                {/* Gradient Overlay for better text readability if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            {/* Content Section */}
            <div className="mt-8 space-y-4">
                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--text-secondary-color)]">
                    <div className="flex items-center gap-1.5">
                        <div className="rounded-full bg-[var(--secondary-color)] p-1">
                            <User className="h-3 w-3 text-[var(--primary-color)]" />
                        </div>
                        <span>
                            by{' '}
                            <span className="font-bold text-[var(--foreground)]">
                                {author}
                            </span>
                        </span>
                    </div>
                    <div className="h-1 w-1 rounded-full bg-[var(--border)]" />
                    <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{formatDate(date)}</span>
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-3xl leading-tight font-black tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--primary-color)] md:text-4xl">
                    {title}
                </h2>

                {/* Excerpt */}
                <div
                    className="line-clamp-3 max-w-3xl text-base leading-relaxed text-[var(--gray-color)]"
                    dangerouslySetInnerHTML={{ __html: sanitizedExcerpt }}
                />

                {/* Read More Link */}
                <div className="pt-2">
                    <button className="group/btn flex items-center gap-2 text-sm font-bold text-[var(--primary-color)]">
                        <span className="relative">
                            <Link href={route('blog.show',id)}>
                                Read Full Story
                            </Link>
                            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[var(--primary-color)] transition-all duration-300 group-hover/btn:w-full" />
                        </span>
                        <ArrowRight
                            className={`h-4 w-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
                        />
                    </button>
                </div>
            </div>
        </div>
    );
}
