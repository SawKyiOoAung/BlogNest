import DashboardLayout from "@/components/modified-components/DashboardLayout";
import MyPostCard from "@/components/modified-components/MyPostCard";
import { Button } from '@/components/ui/button';
import { type Blog } from "@/types/blog";
import { Link } from "@inertiajs/react";
import { CirclePlus } from "lucide-react";
import { route } from "ziggy-js";
import { type Paginated } from "@/types/pagination";
import Pagination from "@/components/modified-components/Pagination";

export default function Index ({ blogs, currentFilter = 'all' } : { blogs : Paginated<Blog>, currentFilter? : string}) {

    let total_numbers = blogs.total;
    console.log(blogs.data);

    const children = (
        <div>
            {/* Filter Tabs */}
            <div className="mb-6 flex gap-6 border-b border-neutral-100 text-sm">
                <Link
                    href={route('blogs.index', { status: 'all' })}
                    preserveState
                    className={`pb-2 font-medium transition-all ${
                        currentFilter === 'all'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-neutral-400 hover:text-neutral-600'
                    }`}
                >
                    All Posts
                </Link>

                <Link
                    href={route('blogs.index', { status: 'published' })}
                    preserveState
                    className={`pb-2 font-medium transition-all ${
                        currentFilter === 'published'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-neutral-400 hover:text-neutral-600'
                    }`}
                >
                    Published
                </Link>

                <Link
                    href={route('blogs.index', { status: 'draft' })}
                    preserveState
                    className={`pb-2 font-medium transition-all ${
                        currentFilter === 'draft'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-neutral-400 hover:text-neutral-600'
                    }`}
                >
                    Drafts
                </Link>
            </div>

            <div className="space-y-4">
                {blogs.data.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-neutral-200 bg-neutral-50 py-12 text-center">
                        <p className="font-medium text-neutral-500">
                            No blogs found
                        </p>
                        <p className="mt-1 text-xs text-neutral-400">
                            There are currently no{' '}
                            {currentFilter !== 'all' ? currentFilter : ''} posts
                            to show here.
                        </p>
                    </div>
                ) : (
                    blogs.data.map((blog: any) => (
                        <MyPostCard key={blog.id} blog={blog} />
                    ))
                )}
            </div>
        </div>
    );

    const createButton = (
        <Link as="button" href={route('blogs.create')}>
            <Button>
                <CirclePlus></CirclePlus>Create a New Blog
            </Button>
        </Link>
    );

    return (
        <>
            <DashboardLayout
                title={`Blogs ( ${total_numbers} )`}
                children={children}
                createButton={createButton}
            ></DashboardLayout>

            <Pagination links={blogs.links}></Pagination>
        </>
    );
}