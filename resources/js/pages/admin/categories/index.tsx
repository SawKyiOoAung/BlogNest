import  AppLayout  from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Edit, Pencil, PencilIcon, Trash } from 'lucide-react';
import { DeleteModal } from '@/components/modified-components/DeleteModal';
import { useState } from 'react';
import Pagination from '@/components/modified-components/Pagination';
import { Paginated } from '@/types/pagination';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Categories',
        href: route('categories.index'),
    },
];

interface Category {
    id: number,
    name : string,
    slug : string
};

type DeleteModalProps = {
    open : boolean;
    onClose : () => void;
    DeleteMessage? : string;
}


export default function Index({categories} :{ categories : Paginated<Category>}) {

    const[openDeleteModal, setOpenDeleteModal] = useState(false);
    const[selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

    function deleteButton () {
        console.log('The delete button popped up!')
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
                <div className='flex flex-col gap-4 h-full p-4 overflow-hidden'>
                    <div className='mt-3 ml-auto'>
                        <Link as='button' href={route('categories.create')}><Button>Add Category</Button></Link>
                    </div>
                    <div className='rounded-xl overflow-hidden border-2 shodow '>
                        <table className="table table-auto text-center w-full">
                            <thead>
                                <tr>
                                    <th className='border p-4'>#</th>
                                    <th className='border p-4'>Name</th>
                                    <th className='border p-4'>Slug</th>
                                    <th className='border p-4'>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.data.map((category, index) => (
                                    <tr key={index}>
                                        <td className='border p-4 text-center'>{index + 1}</td>
                                        <td className='border p-4 text-center'>{category.name}</td>
                                        <td className='border p-4 text-center'>{category.slug}</td>
                                        <td className='border p-4 text-center flex justify-center gap-6 relative'>
                                            <Link href={route('categories.edit', category.id)}>
                                                <Button className='bg-amber-300'>
                                                    <Pencil></Pencil>
                                                </Button>
                                            </Link>

                                            <Button className='bg-red-600'
                                            onClick={() => {
                                                setOpenDeleteModal(true);
                                                setSelectedCategoryId(category.id);
                                            }


                                            }
                                            >
                                                <Trash></Trash>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                            <tfoot>
                                <tr>
                                    <th className='border p-4'>#</th>
                                    <th className='border p-4'>Name</th>
                                    <th className='border p-4'>Slug</th>
                                    <th className='border p-4'>Action</th>
                                </tr>
                            </tfoot>
                        </table>
                        <DeleteModal
                        open = {openDeleteModal} // the state, open or not?? asking question,  currentState = false
                        onClose = {() => {
                            setOpenDeleteModal(false);
                            setSelectedCategoryId(null);
                        }}
                        onConfirm = {() => {
                            if(!selectedCategoryId) return;

                            router.delete(route('categories.destroy', selectedCategoryId), {
                                onFinish: () => {
                                    setOpenDeleteModal(false);
                                    setSelectedCategoryId(null);
                                }
                            })
                        }}


                        deleteMessage='Are you sure you want to delete this Category?'
                        >

                        </DeleteModal>
                    </div>

                    <Pagination links={categories.links} />
                </div>
        </AppLayout>

        
    );
}