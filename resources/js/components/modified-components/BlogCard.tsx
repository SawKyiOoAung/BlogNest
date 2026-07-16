import { Link } from '@inertiajs/react';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';

interface Props {
    id: number;
    image: string;
    author: string;
    date: string;
    excerpt: string;
    category: string;
    title: string;
}

export default function BlogCard({
    id,
    image,
    category,
    title,
    author,
    date,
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

    return (
        <div
            className="group flex h-full flex-col rounded-[var(--radius)] bg-white transition-all duration-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius)] shadow-sm">
                <Link href={route('blog.show', id)}>
                    <img
                        src={image}
                        alt={title}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                            isHovered ? 'scale-105' : 'scale-100'
                        }`}
                    />
                </Link>
                <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-[var(--primary-color)] px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase shadow-md">
                        {category}
                    </span>
                </div>
            </div>

            {/* Content Section */}
            <div className="flex flex-grow flex-col space-y-3">
                {/* Meta Info */}
                <div className="flex items-center gap-3 text-[12px] font-medium text-[var(--text-secondary-color)]">
                    <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-[var(--primary-color)]" />
                        <span className="font-semibold text-gray-900">
                            {author}
                        </span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(date)}</span>
                    </div>
                </div>

                {/* Title */}
                <Link href={route('blog.show', id)}>
                    <h3 className="line-clamp-2 text-xl leading-tight font-bold tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--primary-color)]">
                        {title}
                    </h3>
                </Link>

                {/* Excerpt */}
                <p className="line-clamp-3 flex-grow text-sm leading-relaxed text-[var(--gray-color)]">
                    {excerpt}
                </p>

                {/* Read More Link */}
                <div className="pt-2">
                    <Link
                        href={route('blog.show', id)}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary-color)]"
                    >
                        <span>Read More</span>
                        <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
                        />
                    </Link>
                </div>
            </div>
        </div>
    );
}
