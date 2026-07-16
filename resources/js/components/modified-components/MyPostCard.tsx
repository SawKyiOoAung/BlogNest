import { type Blog } from '@/types/blog';
import { Link, router } from '@inertiajs/react';
import DOMPurify from 'dompurify';
import {
    Calendar,
    CheckCircle2,
    Clock,
    History,
    Pencil,
    Tag,
    Trash,
} from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';
import { Button } from '../ui/button';
import { DeleteModal } from './DeleteModal';

export default function MyPostCard({ blog }: { blog: Blog }) {
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

    const sanitizedExcerpt = DOMPurify.sanitize(blog.excerpt);

    const formatDate = (dateString: string) => {
        try {
            return new Intl.DateTimeFormat('en-us', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            }).format(new Date(dateString));
        } catch (e) {
            return dateString;
        }
    };

    const isPublished = blog.status === 'published';
    const isUpdated = blog.updated_at && blog.updated_at !== blog.created_at;

    return (
        <div className="group relative mb-4 rounded-2xl border border-[var(--border)] bg-white p-4 transition-all duration-300 hover:border-[var(--primary-color)]/30 hover:shadow-md sm:p-5">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
                {/* Thumbnail Section - Full width on mobile, fixed size on desktop */}
                <div className="relative aspect-video w-full flex-shrink-0 overflow-hidden rounded-xl shadow-sm sm:aspect-square sm:w-32">
                    <img
                        src={`/${blog.image}`}
                        alt={blog.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Status Badge */}
                    <div className="absolute top-2 left-2">
                        <span
                            className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase shadow-sm ${
                                isPublished
                                    ? 'border-green-100 bg-green-50 text-green-600'
                                    : 'border-amber-100 bg-amber-50 text-amber-600'
                            }`}
                        >
                            {isPublished ? (
                                <CheckCircle2 size={10} />
                            ) : (
                                <Clock size={10} />
                            )}
                            {blog.status}
                        </span>
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full min-w-0 flex-1 space-y-2">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <h3 className="truncate text-base font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--primary-color)]">
                            {blog.title}
                        </h3>
                        {/* Category Badge */}
                        <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--primary-color)]/10 bg-[var(--secondary-color)] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[var(--primary-color)] uppercase">
                            <Tag size={10} />
                            {blog.category?.name || 'Uncategorized'}
                        </div>
                    </div>

                    <div
                        className="line-clamp-2 text-sm leading-relaxed text-[var(--gray-color)]"
                        dangerouslySetInnerHTML={{ __html: sanitizedExcerpt }}
                    />

                    {/* Date Section - Stacks on mobile */}
                    <div className="flex flex-col gap-x-4 gap-y-1.5 pt-1 text-[11px] font-bold tracking-widest text-[var(--text-secondary-color)] uppercase sm:flex-row sm:items-center">
                        <div className="flex items-center gap-1.5">
                            <Calendar size={12} className="text-gray-400" />
                            <span>
                                Posted:{' '}
                                <span className="text-[var(--foreground)]">
                                    {formatDate(blog.created_at)}
                                </span>
                            </span>
                        </div>

                        {isUpdated && (
                            <>
                                <div className="hidden h-1 w-1 rounded-full bg-gray-300 sm:block" />
                                <div className="flex items-center gap-1.5">
                                    <History
                                        size={12}
                                        className="text-gray-400"
                                    />
                                    <span>
                                        Updated:{' '}
                                        <span className="text-[var(--foreground)]">
                                            {formatDate(blog.updated_at)}
                                        </span>
                                    </span>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Actions Section - Full width on mobile with larger touch targets */}
                <div className="flex w-full items-center justify-end gap-2 border-t border-gray-50 pt-4 sm:w-auto sm:border-0 sm:pt-0">
                    <Link
                        href={route('blogs.edit', blog.id)}
                        title="Edit Blog"
                        className="flex-1 sm:flex-none"
                    >
                        <Button
                            variant="outline"
                            className="flex w-full items-center justify-center gap-2 rounded-xl border-[var(--border)] text-amber-500 transition-all hover:bg-amber-50 hover:text-amber-600 hover:shadow-sm sm:size-10 sm:gap-0 sm:p-0"
                        >
                            <Pencil size={18} />
                            <span className="text-xs font-bold tracking-widest uppercase sm:hidden">
                                Edit
                            </span>
                        </Button>
                    </Link>

                    <Button
                        variant="outline"
                        onClick={() => {
                            setOpenDeleteModal(true);
                            setSelectedBlogId(blog.id);
                        }}
                        title="Delete Blog"
                        className="flex w-full flex-1 items-center justify-center gap-2 rounded-xl border-[var(--border)] text-red-500 transition-all hover:bg-red-50 hover:text-red-600 hover:shadow-sm sm:size-10 sm:flex-none sm:gap-0 sm:p-0"
                    >
                        <Trash size={18} />
                        <span className="text-xs font-bold tracking-widest uppercase sm:hidden">
                            Delete
                        </span>
                    </Button>
                </div>
            </div>

            {/* Delete Modal */}
            <DeleteModal
                open={openDeleteModal}
                onClose={() => {
                    setOpenDeleteModal(false);
                    setSelectedBlogId(null);
                }}
                onConfirm={() => {
                    if (!selectedBlogId) return;
                    router.delete(route('blogs.destroy', blog.id), {
                        onFinish: () => {
                            setOpenDeleteModal(false);
                            setSelectedBlogId(null);
                        },
                    });
                }}
                deleteMessage={`Are you sure you want to delete the blog "${blog.title}"? This action cannot be undone.`}
            />
        </div>
    );
}
