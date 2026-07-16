import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, ChevronRight, ChevronUp, Hash } from 'lucide-react';
import { useState } from 'react';
import { Category } from '@/types/blog';

type Props = {
    categories: Category[];
};


export default function CategoryCard({ categories }: Props) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [showAll, setShowAll] = useState(false);
    const { url } = usePage();

    // Limit initial display to 6 categories
    const initialLimit = 6;
    const displayedCategories = showAll
        ? categories
        : categories.slice(0, initialLimit);
    const hasMore = categories.length > initialLimit;

    return (
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            {/* Header */}
            <div className="mb-6 flex items-center gap-2">
                <div className="rounded-lg bg-[var(--secondary-color)] p-1.5">
                    <Hash className="h-4 w-4 text-[var(--primary-color)]" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)]">
                    Categories
                </h3>
            </div>

            {/* Category List */}
            <ul className="space-y-1.5">
                {displayedCategories.map((cat, index) => {
                    // Check if current URL matches category slug (assuming route structure)
                    const isActive = url.includes(`/category/${cat.slug}`);
                    const isHovered = hoveredIndex === index;

                    return (
                        <li
                            key={cat.id}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <Link
                                href={`/category/${cat.slug}`}
                                className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                                    isActive
                                        ? 'bg-[var(--primary-color)] text-white shadow-md'
                                        : isHovered
                                          ? 'translate-x-1 bg-[var(--secondary-color)] text-[var(--primary-color)]'
                                          : 'text-[var(--gray-color)] hover:bg-gray-50'
                                } `}
                            >
                                <span className="truncate">{cat.name}</span>
                                <ChevronRight
                                    className={`h-4 w-4 transition-transform duration-300 ${
                                        isHovered
                                            ? 'translate-x-1 opacity-100'
                                            : '-translate-x-2 opacity-0'
                                    }`}
                                />
                            </Link>
                        </li>
                    );
                })}
            </ul>

            {/* Show More / Less Toggle */}
            {hasMore && (
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold text-[var(--primary-color)] transition-colors hover:bg-[var(--secondary-color)]/50"
                >
                    {showAll ? (
                        <>
                            <span>Show Less</span>
                            <ChevronUp className="h-3.5 w-3.5" />
                        </>
                    ) : (
                        <>
                            <span>
                                Show More ({categories.length - initialLimit})
                            </span>
                            <ChevronDown className="h-3.5 w-3.5" />
                        </>
                    )}
                </button>
            )}

            {/* Popular Tags Section */}
            <div className="mt-8 border-t border-[var(--border)] pt-6">
                <p className="mb-4 text-[10px] font-bold tracking-widest text-[var(--text-secondary-color)] uppercase">
                    Popular Tags
                </p>
                <div className="flex flex-wrap gap-2">
                    {['English', 'Facts', 'Life', 'Mindset', 'Growth'].map(
                        (tag) => (
                            <Link
                                key={tag}
                                href={`/tag/${tag.toLowerCase()}`}
                                className="cursor-pointer rounded-full border border-[var(--border)] bg-gray-50 px-3 py-1 text-[10px] font-bold text-[var(--gray-color)] transition-all hover:border-[var(--primary-color)] hover:text-[var(--primary-color)] hover:shadow-sm"
                            >
                                #{tag}
                            </Link>
                        ),
                    )}
                </div>
            </div>
        </div>
    );
}
