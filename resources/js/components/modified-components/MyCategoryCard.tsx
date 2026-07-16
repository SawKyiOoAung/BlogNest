import { type Category } from '@/types/category';
import { router } from '@inertiajs/react';
import { Hash, Pencil, Tag, Trash } from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';
import { Button } from '../ui/button';
import { DeleteModal } from './DeleteModal';
import EditCategoryModal from './EditCategoryModal';

export default function MyCategoryCard({ category }: { category: Category }) {
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
        null,
    );
    const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);

    return (
        <div className="group relative mb-4 rounded-2xl border border-[var(--border)] bg-white p-5 transition-all duration-300 hover:border-[var(--primary-color)]/30 hover:shadow-md">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                {/* Icon Section */}
                <div className="flex-shrink-0">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--secondary-color)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        <Hash className="h-6 w-6 text-[var(--primary-color)]" />
                    </div>
                </div>

                {/* Info Section */}
                <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                        <h3 className="truncate text-base font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--primary-color)]">
                            {category.name}
                        </h3>
                        <div className="rounded-full border border-[var(--primary-color)]/10 bg-[var(--secondary-color)] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[var(--primary-color)] uppercase">
                            Category
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[var(--text-secondary-color)] uppercase">
                        <Tag size={12} className="text-gray-400" />
                        <span>
                            Slug:{' '}
                            {category.slug ||
                                category.name
                                    .toLowerCase()
                                    .replace(/\s+/g, '-')}
                        </span>
                    </div>
                </div>

                {/* Actions Section */}
                <div className="flex w-full items-center justify-end gap-2 border-t border-gray-50 pt-4 sm:w-auto sm:border-0 sm:pt-0">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setOpenEditCategoryModal(true)}
                        title="Edit Category"
                        className="size-10 rounded-xl border-[var(--border)] text-amber-500 transition-all hover:bg-amber-50 hover:text-amber-600 hover:shadow-sm"
                    >
                        <Pencil size={18} />
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                            setOpenDeleteModal(true);
                            setSelectedCategoryId(category.id);
                        }}
                        title="Delete Category"
                        className="size-10 rounded-xl border-[var(--border)] text-red-500 transition-all hover:bg-red-50 hover:text-red-600 hover:shadow-sm"
                    >
                        <Trash size={18} />
                    </Button>
                </div>
            </div>

            {/* Modals */}
            <EditCategoryModal
                open={openEditCategoryModal}
                onClose={() => setOpenEditCategoryModal(false)}
                category={category}
            />

            <DeleteModal
                open={openDeleteModal}
                onClose={() => {
                    setOpenDeleteModal(false);
                    setSelectedCategoryId(null);
                }}
                onConfirm={() => {
                    if (!selectedCategoryId) return;
                    router.delete(route('categories.destroy', category.id), {
                        onFinish: () => {
                            setOpenDeleteModal(false);
                            setSelectedCategoryId(null);
                        },
                    });
                }}
                deleteMessage={`Are you sure you want to delete the category "${category.name}"? This action cannot be undone.`}
            />
        </div>
    );
}
