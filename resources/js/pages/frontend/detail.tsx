import Footer from '@/components/modified-components/Footer';
import Navbar from '@/components/modified-components/Navbar';
import RightReserved from '@/components/modified-components/RightReserved';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Calendar, Heart, Share2, User } from 'lucide-react';
import { useState } from 'react';
import { Blog } from '@/types/blog';

interface BlogDetailProps {
    blog: Blog,
    is_locked : boolean,
    relatedBlogs?: Array<{
        id: number;
        title: string;
        excerpt: string;
        image: string;
        category: {
            name: string;
        };
        user: {
            name: string;
        };
        created_at: string;
    }>;
}

export default function BlogDetail({
    blog,
    is_locked,
    relatedBlogs = [],
}: BlogDetailProps) {

    const { auth } = usePage<{ auth: { user: any } }>().props;
    const [liked, setLiked] = useState(false);

    const handleUnlockAction = () => {
        if(!auth.user) {
            router.get('/login');
            return;
        }

        if (auth.user.credits < 5) {
            alert("You don't have enough credits! Head to the token shop to top up your balance.");
            return;
        }

        router.post(`/blog/{blog.id}/unlock}`, {}, {
            onSuccess: () => {
                console.log('Article unlocked successfully!');
            },
            onError: (errors) => {
                console.error('Failed to unlock article:', errors);
            }
        })
    }

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const readingTime = Math.ceil(blog.content.split(' ').length / 200);

    return (
        <>
            <Head title={blog.title} />

            <div className="min-h-screen bg-white dark:bg-gray-900">
                {/* Navigation */}
                <div className="px-3 sm:px-10 lg:px-20">
                    <Navbar />
                </div>

                {/* Back Button */}
                <div className="px-3 py-4 sm:px-10 lg:px-20">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 font-medium text-[#2E76F6] transition-colors hover:text-[#1559ED]"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Back to Blog
                    </Link>
                </div>

                {/* Main Content */}
                <div className="px-3 py-8 sm:px-10 lg:px-20">
                    <div className="mx-auto max-w-4xl">
                        {/* Header Section */}
                        <div className="mb-8">
                            {/* Category Badge */}
                            <div className="mb-4">
                                <span className="inline-block rounded-full bg-[#dce4f1] px-3 py-1 text-sm font-semibold text-[#2E76F6]">
                                    {blog.category.name}
                                </span>
                            </div>

                            {/* Title */}
                            <h1 className="mb-4 text-4xl leading-tight font-bold text-gray-900 md:text-5xl dark:text-white">
                                {blog.title}
                            </h1>

                            {/* Excerpt */}
                            <p className="mb-6 text-lg text-[#9CA7B4] dark:text-gray-400">
                                {blog.excerpt}
                            </p>

                            {/* Meta Information */}
                            <div className="flex flex-wrap items-center gap-6 border-b border-[#dce4f1] pb-6 text-sm text-[#9CA7B4] dark:border-gray-700 dark:text-gray-400">
                                {/* Author */}
                                <div className="flex items-center gap-2">
                                    {blog.user.profile_image ? (
                                        <img
                                            src={`/${blog.user.profile_image}`}
                                            alt={blog.user.name}
                                            className="h-8 w-8 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dce4f1]">
                                            <User className="h-4 w-4 text-[#2E76F6]" />
                                        </div>
                                    )}
                                    <span className="font-medium text-gray-700 dark:text-gray-300">
                                        {blog.user.name}
                                    </span>
                                </div>

                                {/* Date */}
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>{formatDate(blog.created_at)}</span>
                                </div>

                                {/* Reading Time */}
                                <div className="flex items-center gap-2">
                                    <span>{readingTime} min read</span>
                                </div>
                            </div>
                        </div>

                        {/* Featured Image */}
                        {blog.image && (
                            <div className="mb-8 overflow-hidden rounded-lg shadow-lg">
                                <img
                                    src={`/${blog.image}`}
                                    alt={blog.title}
                                    className="h-96 w-full object-cover"
                                />
                            </div>
                        )}

                        {/* Blog Content */}
                        <div className="prose prose-lg mb-12 max-w-none dark:prose-invert prose-p:my-5">
                            {is_locked ? (
                                <div className="relative">
                                    {/* Entire content with limited height */}
                                    <div
                                        className="pointer-events-none max-h-[500px] overflow-hidden leading-relaxed text-gray-700 dark:text-gray-300"
                                        dangerouslySetInnerHTML={{
                                            __html: blog.content,
                                        }}
                                    />

                                    {/* Overlay fade */}
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent dark:from-gray-900 dark:via-gray-900/70"></div>

                                    {/* The lock CTA card */}
                                    <div className="absolute right-0 bottom-4 left-0 mx-auto max-w-md rounded-xl border border-gray-200 bg-white/90 p-6 text-center shadow-lg backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/90">
                                        <div className="mb-2 text-xl">💎</div>
                                        <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">
                                            Unlock Premium Article
                                        </h3>
                                        <p className="mb-4 text-xs text-gray-600 dark:text-gray-400">
                                            Spend 5 credits to instantly unlock
                                            the full length of this post.
                                        </p>
                                        <button
                                            onClick={handleUnlockAction}
                                            // disabled={processing}
                                            className="w-full rounded-lg bg-[#2E76F6] py-2 text-sm font-semibold text-white shadow hover:bg-[#1559ED]"
                                        >
                                            Unlock for 5 Credits
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div
                                    className="leading-relaxed text-gray-700 dark:text-gray-300"
                                    dangerouslySetInnerHTML={{
                                        __html: blog.content,
                                    }}
                                />
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-4 border-t border-b border-[#dce4f1] py-8 dark:border-gray-700">
                            <button
                                onClick={() => setLiked(!liked)}
                                className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-colors ${
                                    liked
                                        ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                                        : 'bg-[#dce4f1] text-[#9CA7B4] hover:bg-[#2E76F6] hover:text-white dark:bg-gray-800 dark:hover:bg-[#2E76F6]'
                                }`}
                            >
                                <Heart
                                    className={`h-5 w-5 ${liked ? 'fill-current' : ''}`}
                                />
                                <span className="font-medium">
                                    {liked ? 'Liked' : 'Like'}
                                </span>
                            </button>

                            <button className="flex items-center gap-2 rounded-lg bg-[#dce4f1] px-4 py-2 text-[#9CA7B4] transition-colors hover:bg-[#2E76F6] hover:text-white dark:bg-gray-800 dark:hover:bg-[#2E76F6]">
                                <Share2 className="h-5 w-5" />
                                <span className="font-medium">Share</span>
                            </button>
                        </div>

                        {/* Author Bio Section */}
                        <div className="my-12 rounded-lg bg-[#dce4f1] p-6 dark:bg-gray-800">
                            <div className="flex items-start gap-4">
                                {blog.user.profile_image ? (
                                    <img
                                        src={`/${blog.user.profile_image}`}
                                        alt={blog.user.name}
                                        className="h-16 w-16 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2E76F6]">
                                        <User className="h-8 w-8 text-white" />
                                    </div>
                                )}
                                <div>
                                    <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                                        About {blog.user.name}
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-300">
                                        {blog.user.name} is a passionate writer
                                        on BlogNest. Follow their work to stay
                                        updated with their latest insights and
                                        stories.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Related Posts */}
                        {relatedBlogs.length > 0 && (
                            <div className="my-12">
                                <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
                                    Related Articles
                                </h2>
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {relatedBlogs.map((relatedBlog) => (
                                        <Link
                                            key={relatedBlog.id}
                                            href={`/blog/${relatedBlog.id}`}
                                            className="group overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-lg dark:bg-gray-800"
                                        >
                                            {relatedBlog.image && (
                                                <div className="relative h-48 overflow-hidden bg-[#dce4f1]">
                                                    <img
                                                        src={relatedBlog.image}
                                                        alt={relatedBlog.title}
                                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                    />
                                                </div>
                                            )}
                                            <div className="p-4">
                                                <div className="mb-2">
                                                    <span className="text-xs font-semibold text-[#2E76F6] uppercase">
                                                        {
                                                            relatedBlog.category
                                                                .name
                                                        }
                                                    </span>
                                                </div>
                                                <h3 className="mb-2 line-clamp-2 font-bold text-gray-900 transition-colors group-hover:text-[#2E76F6] dark:text-white">
                                                    {relatedBlog.title}
                                                </h3>
                                                <p className="mb-3 line-clamp-2 text-sm text-[#9CA7B4] dark:text-gray-400">
                                                    {relatedBlog.excerpt}
                                                </p>
                                                <div className="flex items-center justify-between text-xs text-[#9CA7B4]">
                                                    <span>
                                                        {relatedBlog.user.name}
                                                    </span>
                                                    <span>
                                                        {formatDate(
                                                            relatedBlog.created_at,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="px-3 sm:px-10 lg:px-20">
                    <Footer />
                </div>
                <RightReserved />
            </div>
        </>
    );
}
