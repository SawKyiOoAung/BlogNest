import ProfileSidebar from '@/components/modified-components/ProfileSidebar';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type Blog } from '@/types/blog';
import { type Category } from '@/types/category';
import { Link, useForm } from '@inertiajs/react';
import DOMPurify from 'dompurify';
import {
    FileText,
    History,
    Image as ImageIcon,
    LayoutDashboard,
    Menu,
    Save,
    Send,
    Tag,
    Type,
    UploadCloud,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { route } from 'ziggy-js';
import Img from '/public/storage/logo-removebg-preview.png';

export default function Edit({
    blog,
    categories,
}: {
    blog: Blog;
    categories: Category[];
}) {
    const [imagePreview, setImagePreview] = useState<string | null>(
        blog.image ? `/${blog.image}` : null,
    );
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Auto-collapse on smaller screens to match DashboardLayout behavior
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setIsCollapsed(true);
            } else {
                setIsCollapsed(false);
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    function slugify(text: string) {
        return text
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }

    const { data, setData, post, errors, processing } = useForm({
        _method: 'PUT',
        user_id: 1,
        title: blog?.title || '',
        slug: blog?.slug || '',
        excerpt: blog?.excerpt || '',
        image: blog?.image || null,
        content: blog?.content || '',
        status: blog?.status || 'draft',
        category_id: blog?.category_id || '',
        is_premium: blog?.is_premium || '0',
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setData('image', file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('blogs.update', blog.id), {
            forceFormData: true,
        });
    }

    return (
        <div className="flex min-h-screen flex-col overflow-x-hidden bg-gray-50/50">
            {/* Header */}
            <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between border-b border-[var(--border)] bg-white px-4 shadow-sm sm:px-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 lg:hidden"
                    >
                        <Menu size={24} />
                    </button>
                    <Link href={route('home')}>
                        <img
                            src={Img}
                            alt="logo"
                            className="h-10 w-auto object-contain sm:h-12"
                        />
                    </Link>
                </div>
                <div className="flex items-center gap-3">
                    <Link href={route('dashboard')}>
                        <Button
                            variant="outline"
                            className="hidden items-center gap-2 rounded-xl border-[var(--border)] text-[var(--gray-color)] transition-all hover:bg-[var(--secondary-color)]/30 hover:text-[var(--primary-color)] sm:flex"
                        >
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </Button>
                    </Link>
                </div>
            </header>

            <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 gap-6 p-4 sm:p-6 lg:p-8">
                {/* Sidebar - Desktop */}
                <div
                    className={`hidden flex-shrink-0 transition-all duration-500 ease-in-out lg:block ${isCollapsed ? 'w-20' : 'w-64'}`}
                >
                    <div className="sticky top-28">
                        <ProfileSidebar
                            isCollapsed={isCollapsed}
                            setIsCollapsed={setIsCollapsed}
                        />
                    </div>
                </div>

                {/* Sidebar - Mobile Overlay */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-50 flex lg:hidden">
                        <div
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm"
                            onClick={() => setIsMobileMenuOpen(false)}
                        ></div>
                        <div className="relative h-full w-64 animate-in bg-white shadow-2xl duration-300 slide-in-from-left">
                            <ProfileSidebar
                                isCollapsed={false}
                                setIsCollapsed={() =>
                                    setIsMobileMenuOpen(false)
                                }
                            />
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                <main className="min-w-0 flex-1">
                    <div className="flex flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white shadow-sm">
                        {/* Page Header */}
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-white/50 px-6 py-6 backdrop-blur-md">
                            <div className="flex items-center gap-3">
                                <History
                                    size={20}
                                    className="text-[var(--primary-color)]"
                                />
                                <h1 className="text-xl font-black tracking-tight text-[var(--foreground)]">
                                    Edit Post
                                </h1>
                            </div>
                            <div className="hidden items-center gap-2 text-xs font-bold tracking-widest text-[var(--text-secondary-color)] uppercase sm:flex">
                                <span>Dashboard</span>
                                <span className="text-gray-300">/</span>
                                <span className="text-[var(--primary-color)]">
                                    Edit
                                </span>
                            </div>
                        </div>

                        {/* Form Body */}
                        <div className="flex-1 p-4 sm:p-8">
                            <form
                                onSubmit={submit}
                                className="mx-auto max-w-5xl space-y-8"
                            >
                                <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
                                    {/* Main Editor Area */}
                                    <div className="min-w-0 space-y-8">
                                        {/* Title Input */}
                                        <div className="space-y-3">
                                            <Label
                                                htmlFor="title"
                                                className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                            >
                                                <Type
                                                    size={14}
                                                    className="text-[var(--primary-color)]"
                                                />
                                                Post Title
                                            </Label>
                                            <Input
                                                id="title"
                                                type="text"
                                                value={data.title}
                                                onChange={(e) => {
                                                    setData(
                                                        'title',
                                                        e.target.value,
                                                    );
                                                    setData(
                                                        'slug',
                                                        slugify(e.target.value),
                                                    );
                                                }}
                                                placeholder="Enter a catchy title..."
                                                className="h-14 rounded-2xl border-[var(--border)] bg-gray-50/30 px-5 text-xl font-bold transition-all focus:ring-[var(--primary-color)] sm:text-2xl"
                                            />
                                            {errors.title && (
                                                <p className="mt-1 text-xs font-medium text-red-500">
                                                    {errors.title}
                                                </p>
                                            )}
                                        </div>

                                        {/* Excerpt Input */}
                                        <div className="space-y-3">
                                            <Label
                                                htmlFor="excerpt"
                                                className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                            >
                                                <FileText
                                                    size={14}
                                                    className="text-[var(--primary-color)]"
                                                />
                                                Short Excerpt
                                            </Label>
                                            <textarea
                                                id="excerpt"
                                                value={data.excerpt}
                                                onChange={(e) =>
                                                    setData(
                                                        'excerpt',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Write a brief summary to hook your readers..."
                                                className="min-h-[120px] w-full resize-none rounded-2xl border border-[var(--border)] bg-gray-50/30 p-5 text-sm leading-relaxed transition-all outline-none focus:border-transparent focus:ring-2 focus:ring-[var(--primary-color)]"
                                            />
                                            {errors.excerpt && (
                                                <p className="mt-1 text-xs font-medium text-red-500">
                                                    {errors.excerpt}
                                                </p>
                                            )}
                                        </div>

                                        {/* Premium Input */}
                                        <div className="flex min-w-[300px] flex-col gap-2">
                                            <label
                                                htmlFor="is_premium"
                                                className="text-sm font-semibold text-gray-700"
                                            >
                                                Article Access Level
                                            </label>
                                            <select
                                                id="is_premium"
                                                name="is_premium"
                                                value={data.is_premium}
                                                onChange={(e) =>
                                                    setData(
                                                        'is_premium',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                            >
                                                <option value={0}>
                                                    🔓 Free Access — Open to all
                                                    readers
                                                </option>
                                                <option value={1}>
                                                    💎 Premium Lock — Costs 5
                                                    Credits to unlock
                                                </option>
                                            </select>
                                        </div>

                                        {/* Content Editor */}
                                        <div className="space-y-3">
                                            <Label className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase">
                                                <FileText
                                                    size={14}
                                                    className="text-[var(--primary-color)]"
                                                />
                                                Story Content
                                            </Label>
                                            <div className="w-full overflow-hidden">
                                                <SimpleEditor
                                                    content={data.content}
                                                    onChange={(html) =>
                                                        setData(
                                                            'content',
                                                            DOMPurify.sanitize(
                                                                html,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </div>
                                            {errors.content && (
                                                <p className="mt-1 text-xs font-medium text-red-500">
                                                    {errors.content}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Sidebar Settings */}
                                    <div className="space-y-6">
                                        {/* Featured Image Upload */}
                                        <div className="space-y-4 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm">
                                            <Label className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase">
                                                <ImageIcon
                                                    size={14}
                                                    className="text-[var(--primary-color)]"
                                                />
                                                Featured Image
                                            </Label>

                                            <div
                                                onClick={() =>
                                                    fileInputRef.current?.click()
                                                }
                                                className={`group relative flex aspect-video cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border-2 border-dashed transition-all ${
                                                    imagePreview
                                                        ? 'border-transparent'
                                                        : 'border-[var(--border)] hover:border-[var(--primary-color)] hover:bg-[var(--secondary-color)]/20'
                                                }`}
                                            >
                                                {imagePreview ? (
                                                    <>
                                                        <img
                                                            src={imagePreview}
                                                            alt="Preview"
                                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                        />
                                                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity group-hover:opacity-100">
                                                            <p className="text-[10px] font-black tracking-[0.2em] text-white uppercase">
                                                                Change Image
                                                            </p>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <>
                                                        <div className="rounded-full bg-gray-50 p-4 text-gray-300 transition-all group-hover:bg-white group-hover:text-[var(--primary-color)]">
                                                            <UploadCloud
                                                                size={32}
                                                            />
                                                        </div>
                                                        <p className="text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase">
                                                            Upload Image
                                                        </p>
                                                    </>
                                                )}
                                            </div>
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleImageChange}
                                                className="hidden"
                                                accept="image/*"
                                            />
                                            {errors.image && (
                                                <p className="mt-1 text-xs font-medium text-red-500">
                                                    {errors.image}
                                                </p>
                                            )}
                                        </div>

                                        {/* Category Selection */}
                                        <div className="space-y-4 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm">
                                            <Label
                                                htmlFor="category_id"
                                                className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                            >
                                                <Tag
                                                    size={14}
                                                    className="text-[var(--primary-color)]"
                                                />
                                                Category
                                            </Label>
                                            <div className="relative">
                                                <select
                                                    id="category_id"
                                                    value={data.category_id}
                                                    onChange={(e) =>
                                                        setData(
                                                            'category_id',
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                    className="h-12 w-full cursor-pointer appearance-none rounded-2xl border border-[var(--border)] bg-gray-50/30 px-5 text-sm font-bold transition-all transition-colors outline-none hover:bg-gray-50 focus:ring-2 focus:ring-[var(--primary-color)]"
                                                >
                                                    <option value="">
                                                        Select Category
                                                    </option>
                                                    {categories.map(
                                                        (category) => (
                                                            <option
                                                                key={
                                                                    category.id
                                                                }
                                                                value={
                                                                    category.id
                                                                }
                                                            >
                                                                {category.name}
                                                            </option>
                                                        ),
                                                    )}
                                                </select>
                                                <div className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gray-400">
                                                    <Tag size={14} />
                                                </div>
                                            </div>
                                            {errors.category_id && (
                                                <p className="mt-1 text-xs font-medium text-red-500">
                                                    {errors.category_id}
                                                </p>
                                            )}
                                        </div>

                                        {/* Publish Actions */}
                                        <div className="space-y-3 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm">
                                            <Button
                                                type="submit"
                                                disabled={processing}
                                                onClick={() =>
                                                    setData(
                                                        'status',
                                                        'published',
                                                    )
                                                }
                                                className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[var(--primary-color)] text-[10px] font-black tracking-[0.2em] text-white uppercase shadow-[var(--primary-color)]/20 shadow-xl transition-all hover:bg-[var(--hover-primary-color)] active:scale-[0.98]"
                                            >
                                                <Send size={16} />
                                                Update & Publish
                                            </Button>

                                            <Button
                                                type="submit"
                                                disabled={processing}
                                                variant="outline"
                                                onClick={() =>
                                                    setData('status', 'draft')
                                                }
                                                className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border-[var(--border)] text-[10px] font-black tracking-[0.2em] text-[var(--gray-color)] uppercase transition-all hover:bg-gray-50 active:scale-[0.98]"
                                            >
                                                <Save size={16} />
                                                Save as Draft
                                            </Button>

                                            <Link
                                                href={route('dashboard')}
                                                className="block"
                                            >
                                                <Button
                                                    variant="ghost"
                                                    className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl text-[10px] font-black tracking-[0.2em] text-red-500 uppercase transition-all hover:bg-red-50 active:scale-[0.98]"
                                                >
                                                    <X size={16} />
                                                    Cancel Changes
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
