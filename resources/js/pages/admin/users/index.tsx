import  AppLayout  from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Pencil, Trash } from 'lucide-react';
import { DeleteModal } from '@/components/modified-components/DeleteModal';
import { useState } from 'react';
import Pagination from '@/components/modified-components/Pagination';
import { Paginated } from '@/types/pagination';
import { User } from '@/types/user';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Users',
        href: route('users.index'),
    },
];



export default function Index({users} : { users: Paginated<User>}) {

    const[openDeleteModal, setOpenDeleteModal] = useState(false);
    const[selectedUserId, setSelectedUserId] = useState<number | null>(null)

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

                <div className='flex flex-col gap-4 h-full p-4 overflow-hidden'>
                    <div className='mt-3 ml-auto'>
                        <Link as='button' href={route('users.create')}><Button>Add User</Button></Link>
                    </div>
                    <div className='rounded-xl overflow-hidden border-2 shodow '>
                        <table className="table table-auto text-center w-full">
                            <thead>
                                <tr>
                                    <th className='border p-4'>#</th>
                                    <th className='border p-4'>Name</th>
                                    <th className='border p-4'>Email</th>
                                    <th className='border p-4'>Profile Image</th>
                                    <th className='border p-4'>Role</th>
                                    <th className='border p-4'>Is Premium</th>
                                    <th className='border p-4'>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.data.map((user, index) => (
                                    <tr key={user.id}>
                                        <td className='border p-4 text-center'>{index + 1}</td>
                                        <td className='border p-4 text-center'>{user.name}</td>
                                        <td className='border p-4 text-center'>{user.email}</td>
                                        <td className='border p-4 text-center'><img src={user.profile_image} alt={user.profile_image} className='h-16 w-16 object-cover'/></td>
                                        <td className='border p-4 text-center'>{user.role.name}</td>
                                        <td className='border p-4 text-center'>True</td>
                                        <td className='border p-4 text-center flex justify-center gap-6 relative'>
                                            <Link href={route('users.edit', user.id)}>
                                                <Button className='bg-amber-300'>
                                                    <Pencil></Pencil>
                                                </Button>
                                            </Link>

                                            <Button className='bg-red-600'
                                            onClick={() => {
                                                setOpenDeleteModal(true);
                                                setSelectedUserId(user.id);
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
                                    <th className='border p-4'>#</th>
                                    <th className='border p-4'>Name</th>
                                    <th className='border p-4'>Email</th>
                                    <th className='border p-4'>Profile Image</th>
                                    <th className='border p-4'>Role</th>
                                    <th className='border p-4'>Is Premium</th>
                                    <th className='border p-4'>Action</th>
                                </tr>
                            </tfoot>
                        </table>

                        <DeleteModal
                        open={openDeleteModal}
                        onClose={() => {
                            setOpenDeleteModal(false);
                            setSelectedUserId(null);
                        }}
                        onConfirm={() => {
                            if(!selectedUserId) return

                            router.delete(route('users.destroy', selectedUserId), {
                                onFinish : () => {
                                    setOpenDeleteModal(false);
                                    setSelectedUserId(null);
                                }
                            })
                        }}
                        deleteMessage='Are you sure you want to delete this user?'
                        />
                    </div>
                    <Pagination links={users.links}/>
                </div>
        </AppLayout>

        
    );
}