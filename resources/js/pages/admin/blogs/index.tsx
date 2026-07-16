import  AppLayout  from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Pencil, Trash } from 'lucide-react';
import { DeleteModal } from '@/components/modified-components/DeleteModal';
import { use, useState } from 'react';
import { Paginated } from '@/types/pagination'
import Pagination from '@/components/modified-components/Pagination';
import { Blog } from '@/types/blog';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Blogs',
        href: route('blogs.index'),
    },
];


type DeleteModalProps = {
    open : boolean,
    onClose : () => void,
    onConfirm : () => void,
    deleteMessage : string,
}

export default function Index({blogs} : {blogs : Paginated<Blog>}) {

    const[openDeleteModal, setOpenDeleteModal] = useState(false);
    const[ selectedBlogId, setSelectedBlogId] = useState<number | null>(null)

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex h-full flex-col gap-4 overflow-hidden p-4">
                <div className="mt-3 ml-auto">
                    <Link as="button" href={route('blogs.create')}>
                        <Button>Add Blog</Button>
                    </Link>
                </div>
                <div className="shodow overflow-hidden rounded-xl border-2">
                    <table className="table w-full table-auto text-center">
                        <thead>
                            <tr>
                                <th className="border p-4">#</th>
                                <th className="border p-4">User_id</th>
                                <th className="border p-4">Title</th>
                                <th className="border p-4">Slug</th>
                                <th className="border p-4">Excerpt</th>
                                <th className="border p-4">Image</th>
                                {/* <th className="border p-4">Content</th> */}
                                <th className="border p-4">Status</th>
                                <th className="border p-4">Category_Id</th>
                                <th className="border p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {blogs.data.map((blog, index) => (
                                <tr key={blog.id}>
                                    <td className="border p-4 text-center">
                                        {index + 1}
                                    </td>
                                    <td className="border p-4 text-center">
                                        {blog.user.name}
                                    </td>
                                    <td className="border p-4 text-center">
                                        {blog.title}
                                    </td>
                                    <td className="border p-4 text-center">
                                        {blog.slug}
                                    </td>
                                    <td className="border p-4 text-center">
                                        {blog.excerpt}
                                    </td>
                                    <td className="border p-4 text-center">
                                        <img
                                            src={`/${blog.image}`}
                                            alt={`/${blog.image}`}
                                            className="h-16 w-16"
                                        />
                                    </td>
                                    {/* <td className="border p-4 text-center">
                                        {blog.content}
                                    </td> */}
                                    <td className="border p-4 text-center">
                                        {blog.status}
                                    </td>
                                    <td className="border p-4 text-center">
                                        {blog.category.name}
                                    </td>
                                    <td className="relative flex justify-center gap-6 border p-4 text-center">
                                        <Link
                                            href={route('blogs.edit', blog.id)}
                                        >
                                            <Button className="bg-amber-300">
                                                <Pencil></Pencil>
                                            </Button>
                                        </Link>

                                        <Button
                                            className="bg-red-600"
                                            onClick={() => {
                                                setOpenDeleteModal(true);
                                                setSelectedBlogId(blog.id);
                                            }}
                                        >
                                            <Trash></Trash>
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                        <tfoot>
                            <tr>
                                <th className="border p-4">#</th>
                                <th className="border p-4">User_id</th>
                                <th className="border p-4">Title</th>
                                <th className="border p-4">Slug</th>
                                <th className="border p-4">Excerpt</th>
                                <th className="border p-4">Image</th>
                                {/* <th className="border p-4">Content</th> */}
                                <th className="border p-4">Status</th>
                                <th className="border p-4">Category_Id</th>
                                <th className="border p-4">Action</th>
                            </tr>
                        </tfoot>
                    </table>
                    <DeleteModal
                        open={openDeleteModal}
                        onClose={() => {
                            setOpenDeleteModal(false);
                            setSelectedBlogId(null);
                        }}
                        onConfirm={() => {
                            if (!selectedBlogId) return;

                            router.delete(
                                route('blogs.destroy', selectedBlogId),
                                {
                                    onFinish: () => {
                                        setOpenDeleteModal(false);
                                        setSelectedBlogId(null);
                                    },
                                },
                            );
                        }}
                        deleteMessage="Are you sure you want to delete this blog?"
                    ></DeleteModal>
                </div>
            </div>

            {/* <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className='rounded-xl overflow-hidden border shadow-sm gap-4'>
                    <table className="w-full table table-auto">
                        <thead>
                            <tr>
                                <th className='p-4 border'>#</th>
                                <th className='p-4 border'>Name</th>
                                <th className='p-4 border'>Description</th>
                                <th className='p-4 border'>Price</th>
                                <th className='p-4 border'>Featured Image</th>
                                <th className='p-4 border'>Created Date</th>
                                <th className='p-4 border'>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            
                            
                        </tbody>
                    </table>
                </div>
                </div> */}

            <Pagination links={blogs.links} />
        </AppLayout>
    );
}