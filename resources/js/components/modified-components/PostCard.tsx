import { Calendar, User } from 'lucide-react';
import { useState } from 'react';

interface Props {
    img: string;
    title: string;
    date: string;
    author: string;
}

export default function PostCard({ img, title, date, author }: Props) {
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
            className="group flex cursor-pointer items-center gap-4 border-b border-[var(--border)] py-3 transition-all duration-300 last:border-0"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Thumbnail Container */}
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl shadow-sm">
                <img
                    src={img}
                    alt={title}
                    className={`h-full w-full object-cover transition-transform duration-500 ${
                        isHovered ? 'scale-110' : 'scale-100'
                    }`}
                />
                <div
                    className={`absolute inset-0 bg-[var(--primary-color)]/10 transition-opacity duration-300 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                />
            </div>

            {/* Content Section */}
            <div className="flex min-w-0 flex-col space-y-1">
                <h4
                    className={`line-clamp-2 text-sm leading-snug font-bold transition-colors duration-300 ${
                        isHovered
                            ? 'text-[var(--primary-color)]'
                            : 'text-[var(--foreground)]'
                    }`}
                >
                    {title}
                </h4>

                <div className="flex items-center gap-3 text-[11px] font-medium text-[var(--text-secondary-color)]">
                    <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-[var(--primary-color)]" />
                        <span className="max-w-[80px] truncate font-semibold text-gray-900">
                            {author}
                        </span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(date)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
