import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from '@inertiajs/react';
import { Modal } from 'flowbite-react';
import {
    CheckCircle2,
    LayoutGrid,
    Link as LinkIcon,
    Tag,
    X,
} from 'lucide-react';
import { route } from 'ziggy-js';

interface Props {
    open: boolean;
    onClose: () => void;
}

export default function CreateCategoryModal({ open, onClose }: Props) {
    function slugify(text: string) {
        return text
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }

    const { data, setData, post, errors, processing, reset } = useForm({
        name: '',
        slug: '',
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('categories.store'), {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    }

    return (
        <Modal
            show={open}
            size="md"
            onClose={onClose}
            popup
            className="backdrop-blur-sm"
        >
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-2xl">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 z-10 rounded-xl p-2 text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600"
                >
                    <X size={20} />
                </button>

                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8 flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--secondary-color)]/50 text-[var(--primary-color)]">
                            <LayoutGrid size={32} />
                        </div>
                        <h3 className="text-2xl font-black tracking-tight text-[var(--foreground)]">
                            Create Category
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--text-secondary-color)]">
                            Organize your content with a new topic
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div className="space-y-4">
                            {/* Category Name */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="name"
                                    className="ml-1 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                >
                                    <Tag
                                        size={12}
                                        className="text-[var(--primary-color)]"
                                    />
                                    Category Name
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => {
                                            setData('name', e.target.value);
                                            setData(
                                                'slug',
                                                slugify(e.target.value),
                                            );
                                        }}
                                        placeholder="e.g. Technology, Lifestyle"
                                        className={`h-12 rounded-2xl border-[var(--border)] bg-gray-50/30 px-5 font-medium transition-all focus:ring-[var(--primary-color)] ${errors.name ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    />
                                </div>
                                {errors.name && (
                                    <p className="ml-1 text-[10px] font-bold tracking-wider text-red-500 uppercase">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Slug Preview (Read-only visual) */}
                            <div className="space-y-2">
                                <Label className="ml-1 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase">
                                    <LinkIcon
                                        size={12}
                                        className="text-[var(--primary-color)]"
                                    />
                                    URL Slug Preview
                                </Label>
                                <div className="flex h-12 items-center overflow-hidden rounded-2xl border border-dashed border-[var(--border)] bg-gray-50/10 px-5 font-mono text-xs text-gray-400">
                                    {data.slug || 'slug-will-appear-here'}
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 pt-4">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-[var(--primary-color)] text-[10px] font-black tracking-[0.2em] text-white uppercase shadow-[var(--primary-color)]/20 shadow-xl transition-all hover:bg-[var(--hover-primary-color)] active:scale-[0.98]"
                            >
                                <CheckCircle2 size={16} />
                                {processing
                                    ? 'Creating...'
                                    : 'Confirm & Create Category'}
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={onClose}
                                className="h-12 rounded-2xl text-[10px] font-black tracking-[0.2em] text-[var(--gray-color)] uppercase transition-all hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </Modal>
    );
}
